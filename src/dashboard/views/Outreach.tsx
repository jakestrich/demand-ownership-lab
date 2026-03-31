import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  flexRender, getCoreRowModel, getSortedRowModel,
  useReactTable, type ColumnDef, type SortingState,
} from "@tanstack/react-table";
import { ArrowUpDown, Send, MessageSquare, BarChart3, CalendarCheck, Megaphone } from "lucide-react";
import { EmptyState } from "../components/EmptyState";
import { MockDataBanner } from "../components/MockDataBanner";
import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { toast } from "sonner";
import type { PartnerMetric, AdChange } from "../types/dashboard";
import { usePartnerMetrics, useAdChanges } from "../hooks/useOutreach";
import { useClient } from "@/contexts/ClientContext";
import { format } from "date-fns";

// ── Helpers ──
const GoogleIcon = () => (
  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="#4285F4"><path d="M3.9998 22.9291C1.7908 22.9291 0 21.1383 0 18.9293s1.7908-3.9998 3.9998-3.9998 3.9998 1.7908 3.9998 3.9998-1.7908 3.9998-3.9998 3.9998zm19.4643-6.0004L15.4632 3.072C14.3586 1.1587 11.9121.5028 9.9988 1.6074S7.4295 5.1585 8.5341 7.0718l8.0009 13.8567c1.1046 1.9133 3.5511 2.5679 5.4644 1.4646 1.9134-1.1046 2.568-3.5511 1.4647-5.4644zM7.5137 4.8438L1.5645 15.1484A4.5 4.5 0 0 1 4 14.4297c2.5597-.0075 4.6248 2.1585 4.4941 4.7148l3.2168-5.5723-3.6094-6.25c-.4499-.7793-.6322-1.6394-.5878-2.4784z"/></svg>
);
const LinkedInIcon = () => (
  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="#0A66C2"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
);

// ── Partner Metrics ──
function PartnerMetricsTab() {
  const { selectedClient } = useClient();
  const { data: result, isLoading } = usePartnerMetrics(selectedClient.slug);
  const metrics = result?.data;

  const [sorting, setSorting] = useState<SortingState>([{ id: "date", desc: true }]);

  const summaries = useMemo(() => {
    if (!metrics) return { sent: 0, replies: 0, rate: 0, meetings: 0 };
    const last30 = metrics.filter((m) => {
      const d = new Date(m.date);
      const now = new Date();
      return (now.getTime() - d.getTime()) / 86400000 <= 30;
    });
    const sent = last30.reduce((a, m) => a + m.sequences_sent, 0);
    const replies = last30.reduce((a, m) => a + m.replies, 0);
    const meetings = last30.reduce((a, m) => a + m.meetings_booked, 0);
    return { sent, replies, rate: sent > 0 ? ((replies / sent) * 100).toFixed(1) : "0", meetings };
  }, [metrics]);

  const weeklyData = useMemo(() => {
    if (!metrics) return [];
    const weeks: Record<string, { week: string; sequences_sent: number; replies: number }> = {};
    metrics.forEach((m) => {
      const d = new Date(m.date);
      const weekStart = new Date(d);
      weekStart.setDate(d.getDate() - d.getDay());
      const key = weekStart.toISOString().split("T")[0];
      if (!weeks[key]) weeks[key] = { week: key, sequences_sent: 0, replies: 0 };
      weeks[key].sequences_sent += m.sequences_sent;
      weeks[key].replies += m.replies;
    });
    return Object.values(weeks).sort((a, b) => a.week.localeCompare(b.week)).slice(-8);
  }, [metrics]);

  const dailyMeetings = useMemo(() => {
    if (!metrics) return [];
    const days: Record<string, number> = {};
    metrics.forEach((m) => {
      days[m.date] = (days[m.date] || 0) + m.meetings_booked;
    });
    return Object.entries(days).sort(([a], [b]) => a.localeCompare(b)).slice(-30).map(([date, meetings]) => ({ date, meetings }));
  }, [metrics]);

  const columns: ColumnDef<PartnerMetric>[] = [
    { accessorKey: "date", header: ({ column }) => <button className="flex items-center gap-1 hover:text-foreground" onClick={() => column.toggleSorting()}>Date <ArrowUpDown className="h-3 w-3" /></button> },
    { accessorKey: "partner_name", header: "Partner" },
    { accessorKey: "channel", header: "Channel", cell: ({ row }) => <Badge variant="secondary" className="text-xs">{row.getValue("channel") === "linkedin" ? "LinkedIn" : "Email"}</Badge> },
    { accessorKey: "sequences_sent", header: ({ column }) => <button className="flex items-center gap-1 hover:text-foreground justify-end w-full" onClick={() => column.toggleSorting()}>Sent <ArrowUpDown className="h-3 w-3" /></button>, cell: ({ row }) => <div className="text-right">{row.getValue("sequences_sent")}</div> },
    { accessorKey: "replies", header: ({ column }) => <button className="flex items-center gap-1 hover:text-foreground justify-end w-full" onClick={() => column.toggleSorting()}>Replies <ArrowUpDown className="h-3 w-3" /></button>, cell: ({ row }) => <div className="text-right">{row.getValue("replies")}</div> },
    { accessorKey: "positive_replies", header: "Positive", cell: ({ row }) => <div className="text-right">{row.getValue("positive_replies")}</div> },
    { accessorKey: "meetings_booked", header: "Meetings", cell: ({ row }) => <div className="text-right">{row.getValue("meetings_booked")}</div> },
    { accessorKey: "response_rate", header: "Rate", cell: ({ row }) => <div className="text-right">{row.getValue("response_rate")}%</div> },
  ];

  const table = useReactTable({
    data: metrics || [],
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  if (isLoading) return <div className="space-y-4">{Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-32" />)}</div>;

  if (!metrics || metrics.length === 0) {
    return (
      <EmptyState
        icon={Megaphone}
        title="No outreach data"
        description="Connect your outreach partners in Settings to start tracking sequences, replies, and meetings booked."
      />
    );
  }

  return (
    <div className="space-y-6">
      <MockDataBanner visible={result?.isMock} />
      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Sequences Sent", value: summaries.sent, icon: Send },
          { label: "Total Replies", value: summaries.replies, icon: MessageSquare },
          { label: "Response Rate", value: `${summaries.rate}%`, icon: BarChart3 },
          { label: "Meetings Booked", value: summaries.meetings, icon: CalendarCheck },
        ].map(({ label, value, icon: Icon }) => (
          <Card key={label} className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 text-muted-foreground mb-1"><Icon className="h-4 w-4" /><span className="text-xs">{label}</span></div>
              <p className="text-2xl font-bold">{value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-card border-border">
          <CardHeader><CardTitle className="text-sm">Sequences & Replies (Weekly)</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="week" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} tickFormatter={(v) => v.slice(5)} />
                <YAxis tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} />
                <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12, color: "hsl(var(--foreground))" }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="sequences_sent" name="Sent" fill="hsl(var(--primary))" radius={[2, 2, 0, 0]} />
                <Bar dataKey="replies" name="Replies" fill="hsl(var(--primary) / 0.5)" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader><CardTitle className="text-sm">Meetings Booked (Daily)</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={dailyMeetings}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="date" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} tickFormatter={(v) => v.slice(5)} />
                <YAxis tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} allowDecimals={false} />
                <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12, color: "hsl(var(--foreground))" }} />
                <Line type="monotone" dataKey="meetings" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Metrics table */}
      <Card className="bg-card border-border overflow-hidden">
        <CardContent className="p-0 overflow-x-auto">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((hg) => (
                <TableRow key={hg.id} className="border-border hover:bg-transparent">
                  {hg.headers.map((h) => <TableHead key={h.id}>{h.isPlaceholder ? null : flexRender(h.column.columnDef.header, h.getContext())}</TableHead>)}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows.slice(0, 20).map((row) => (
                <TableRow key={row.id} className="border-border hover:bg-muted/50">
                  {row.getVisibleCells().map((cell) => <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>)}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

// ── Ad Changes ──
function AdChangesTab() {
  const { selectedClient } = useClient();
  const { data: result } = useAdChanges(selectedClient.slug);
  const [adChanges, setAdChanges] = useState<AdChange[]>([]);
  const [initialized, setInitialized] = useState(false);

  if (result && !initialized) {
    setAdChanges(result.data);
    setInitialized(true);
  }

  const [statusFilter, setStatusFilter] = useState("all");
  const [sorting, setSorting] = useState<SortingState>([{ id: "requested_at", desc: true }]);

  const filtered = useMemo(() => {
    if (statusFilter === "all") return adChanges;
    return adChanges.filter((c) => c.status === statusFilter);
  }, [adChanges, statusFilter]);

  const handleAction = (id: string, action: "approved" | "dismissed") => {
    console.log(`Ad change ${action}: ${id}`);
    setAdChanges((prev) => prev.map((c) => c.id === id ? { ...c, status: action === "approved" ? "approved" : "pending" } : c));
    toast.success(action === "approved" ? "Change approved" : "Change dismissed");
  };

  const CHANGE_COLORS: Record<string, string> = { budget: "bg-blue-500/20 text-blue-400", bid: "bg-purple-500/20 text-purple-400", status: "bg-green-500/20 text-green-400", negative_keyword: "bg-orange-500/20 text-orange-400" };
  const STATUS_BADGE: Record<string, string> = { pending: "bg-yellow-500/20 text-yellow-400", approved: "bg-blue-500/20 text-blue-400", applied: "bg-green-500/20 text-green-400", failed: "bg-red-500/20 text-red-400", rolled_back: "bg-muted text-muted-foreground" };

  const columns: ColumnDef<AdChange>[] = [
    { accessorKey: "requested_at", header: ({ column }) => <button className="flex items-center gap-1 hover:text-foreground" onClick={() => column.toggleSorting()}>Date <ArrowUpDown className="h-3 w-3" /></button>, cell: ({ row }) => format(new Date(row.getValue("requested_at")), "MMM d, HH:mm") },
    { accessorKey: "platform", header: "Platform", cell: ({ row }) => row.getValue("platform") === "google" ? <GoogleIcon /> : <LinkedInIcon /> },
    { accessorKey: "campaign_name", header: "Campaign", cell: ({ row }) => <span className="text-sm">{row.getValue("campaign_name")}</span> },
    { accessorKey: "change_type", header: "Type", cell: ({ row }) => { const t = row.getValue("change_type") as string; return <Badge variant="outline" className={`${CHANGE_COLORS[t] || ""} border-transparent text-[10px]`}>{t.replace("_", " ")}</Badge>; } },
    { accessorKey: "old_value", header: "Old" },
    { accessorKey: "new_value", header: "New" },
    { accessorKey: "reason", header: "Reason", cell: ({ row }) => <span className="text-xs text-muted-foreground line-clamp-1" title={row.getValue("reason")}>{row.getValue("reason")}</span> },
    { accessorKey: "status", header: "Status", cell: ({ row }) => { const s = row.getValue("status") as string; return <Badge variant="outline" className={`${STATUS_BADGE[s] || ""} border-transparent text-[10px]`}>{s}</Badge>; } },
    { accessorKey: "requested_by", header: "By" },
    { accessorKey: "applied_at", header: "Applied", cell: ({ row }) => { const v = row.getValue("applied_at") as string | undefined; return v ? format(new Date(v), "MMM d") : "—"; } },
    {
      id: "actions", header: "",
      cell: ({ row }) => {
        if (row.original.status !== "pending") return null;
        return (
          <div className="flex gap-1">
            <Button size="sm" className="h-6 text-[10px] bg-primary text-primary-foreground" onClick={(e) => { e.stopPropagation(); handleAction(row.original.id, "approved"); }}>Approve</Button>
            <Button size="sm" variant="ghost" className="h-6 text-[10px] text-muted-foreground" onClick={(e) => { e.stopPropagation(); handleAction(row.original.id, "dismissed"); }}>Dismiss</Button>
          </div>
        );
      },
    },
  ];

  const table = useReactTable({ data: filtered, columns, state: { sorting }, onSortingChange: setSorting, getCoreRowModel: getCoreRowModel(), getSortedRowModel: getSortedRowModel() });

  return (
    <div className="space-y-4">
      <MockDataBanner visible={result?.isMock} />
      <Select value={statusFilter} onValueChange={setStatusFilter}>
        <SelectTrigger className="w-[160px] bg-card border-border"><SelectValue placeholder="Status" /></SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Status</SelectItem>
          <SelectItem value="pending">Pending</SelectItem>
          <SelectItem value="approved">Approved</SelectItem>
          <SelectItem value="applied">Applied</SelectItem>
          <SelectItem value="failed">Failed</SelectItem>
        </SelectContent>
      </Select>
      <Card className="bg-card border-border overflow-hidden">
        <CardContent className="p-0 overflow-x-auto">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((hg) => (
                <TableRow key={hg.id} className="border-border hover:bg-transparent">
                  {hg.headers.map((h) => <TableHead key={h.id}>{h.isPlaceholder ? null : flexRender(h.column.columnDef.header, h.getContext())}</TableHead>)}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows.length ? table.getRowModel().rows.map((row) => (
                <TableRow key={row.id} className="border-border hover:bg-muted/50">
                  {row.getVisibleCells().map((cell) => <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>)}
                </TableRow>
              )) : (
                <TableRow><TableCell colSpan={columns.length} className="h-24 text-center text-muted-foreground">No ad changes found.</TableCell></TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

export default function Outreach() {
  return (
    <Tabs defaultValue="partner">
      <TabsList className="bg-muted">
        <TabsTrigger value="partner">Partner Metrics</TabsTrigger>
        <TabsTrigger value="adchanges">Ad Changes</TabsTrigger>
      </TabsList>
      <TabsContent value="partner" className="mt-6"><PartnerMetricsTab /></TabsContent>
      <TabsContent value="adchanges" className="mt-6"><AdChangesTab /></TabsContent>
    </Tabs>
  );
}
