import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  flexRender, getCoreRowModel, getSortedRowModel, getFilteredRowModel,
  useReactTable, type ColumnDef, type SortingState,
} from "@tanstack/react-table";
import { ArrowUpDown, Search, Phone, Mail, Calendar, StickyNote, GitPullRequest } from "lucide-react";
import { EmptyState } from "../components/EmptyState";
import { MockDataBanner } from "../components/MockDataBanner";
import type { Deal, DealDetail, Contact } from "../types/dashboard";
import { mockDealDetails } from "../mocks/viewMocks";
import { usePipelineDeals, usePipelineContacts } from "../hooks/usePipelineData";
import { useClient } from "@/contexts/ClientContext";

const STAGES = ["Qualification", "Discovery", "Proposal", "Negotiation", "Closed Won", "Closed Lost"];

function TierBadge({ tier, large }: { tier: Deal["ai_tier"]; large?: boolean }) {
  const colors = {
    PURSUE: "bg-green-500/20 text-green-400 border-green-500/30",
    EVALUATE: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    DEPRIORITIZE: "bg-red-500/20 text-red-400 border-red-500/30",
  };
  return (
    <Badge variant="outline" className={`${colors[tier]} ${large ? "text-sm px-3 py-1" : "text-[10px] px-1.5"}`}>
      {tier}
    </Badge>
  );
}

function AIScoreGauge({ score }: { score: number }) {
  const color = score >= 70 ? "#4ade80" : score >= 40 ? "#facc15" : "#f87171";
  const circumference = 2 * Math.PI * 40;
  const offset = circumference - (score / 100) * circumference;
  return (
    <div className="relative w-24 h-24 mx-auto">
      <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="40" fill="none" stroke="hsl(var(--border))" strokeWidth="8" />
        <circle cx="50" cy="50" r="40" fill="none" stroke={color} strokeWidth="8"
          strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round" />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-xl font-bold" style={{ color }}>{score}</span>
      </div>
    </div>
  );
}

function DealCard({ deal, onClick }: { deal: Deal; onClick: () => void }) {
  return (
    <Card className="bg-card border-border cursor-pointer hover:border-primary/40 transition-colors" onClick={onClick}>
      <CardContent className="p-3 space-y-1.5">
        <p className="font-semibold text-sm leading-tight">{deal.name}</p>
        <p className="text-xs text-muted-foreground">{deal.company}</p>
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">${deal.amount.toLocaleString()}</span>
          <TierBadge tier={deal.ai_tier} />
        </div>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{deal.owner}</span>
          <span>{deal.days_in_stage} days</span>
        </div>
      </CardContent>
    </Card>
  );
}

function DealDetailPanel({ deal, onClose }: { deal: DealDetail | null; onClose: () => void }) {
  if (!deal) return null;
  const activityIcon = { call: Phone, email: Mail, meeting: Calendar, note: StickyNote };
  return (
    <Sheet open={!!deal} onOpenChange={(open) => !open && onClose()}>
      <SheetContent side="right" className="w-[420px] sm:max-w-[420px] bg-card border-border overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="text-foreground">{deal.name}</SheetTitle>
        </SheetHeader>
        <div className="mt-6 space-y-6">
          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div><span className="text-muted-foreground">Amount</span><p className="font-medium">${deal.amount.toLocaleString()}</p></div>
            <div><span className="text-muted-foreground">Stage</span><p className="font-medium">{deal.stage}</p></div>
            <div><span className="text-muted-foreground">Owner</span><p className="font-medium">{deal.owner}</p></div>
            <div><span className="text-muted-foreground">Company</span><p className="font-medium">{deal.company}</p></div>
          </div>
          {/* AI Score */}
          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground">AI Score</p>
            <AIScoreGauge score={deal.ai_score} />
            <TierBadge tier={deal.ai_tier} large />
          </div>
          {/* Risk Flags */}
          <div>
            <h4 className="text-sm font-semibold mb-2">Risk Flags</h4>
            {deal.risk_flags.length > 0 ? (
              <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                {deal.risk_flags.map((f, i) => <li key={i}>{f}</li>)}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">No risk flags</p>
            )}
          </div>
          {/* Recommended Next Steps */}
          <div>
            <h4 className="text-sm font-semibold mb-2">Recommended Next Steps</h4>
            <p className="text-sm text-muted-foreground">{deal.recommended_next_steps}</p>
          </div>
          {/* Activity Timeline */}
          <div>
            <h4 className="text-sm font-semibold mb-3">Activity Timeline</h4>
            <div className="space-y-3">
              {deal.activities.map((a, i) => {
                const Icon = activityIcon[a.type];
                return (
                  <div key={i} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className="rounded-full p-1.5 bg-muted"><Icon className="h-3 w-3 text-muted-foreground" /></div>
                      {i < deal.activities.length - 1 && <div className="w-px flex-1 bg-border mt-1" />}
                    </div>
                    <div className="pb-3">
                      <p className="text-xs text-muted-foreground">{a.date}</p>
                      <p className="text-sm">{a.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          {/* Days in stage */}
          <Card className="bg-muted/50 border-border">
            <CardContent className="p-3 text-center">
              <p className="text-xs text-muted-foreground">Days in current stage</p>
              <p className="text-2xl font-bold text-primary">{deal.days_in_stage}</p>
            </CardContent>
          </Card>
        </div>
      </SheetContent>
    </Sheet>
  );
}

const contactColumns: ColumnDef<Contact>[] = [
  { accessorKey: "name", header: ({ column }) => <button className="flex items-center gap-1 hover:text-foreground" onClick={() => column.toggleSorting()}>Name <ArrowUpDown className="h-3 w-3" /></button>, cell: ({ row }) => <span className="font-medium">{row.getValue("name")}</span> },
  { accessorKey: "email", header: "Email", cell: ({ row }) => <span className="text-muted-foreground">{row.getValue("email")}</span> },
  { accessorKey: "company", header: ({ column }) => <button className="flex items-center gap-1 hover:text-foreground" onClick={() => column.toggleSorting()}>Company <ArrowUpDown className="h-3 w-3" /></button> },
  { accessorKey: "title", header: "Title" },
  {
    accessorKey: "lifecycle_stage", header: "Stage",
    cell: ({ row }) => {
      const stage = row.getValue("lifecycle_stage") as string;
      const colors: Record<string, string> = { Lead: "bg-muted text-muted-foreground", MQL: "bg-blue-500/20 text-blue-400", SQL: "bg-green-500/20 text-green-400", Customer: "bg-primary/20 text-primary" };
      return <Badge variant="outline" className={`${colors[stage] || ""} border-transparent text-xs`}>{stage}</Badge>;
    },
  },
  { accessorKey: "lead_source", header: "Source" },
  { accessorKey: "last_activity", header: ({ column }) => <button className="flex items-center gap-1 hover:text-foreground" onClick={() => column.toggleSorting()}>Last Activity <ArrowUpDown className="h-3 w-3" /></button> },
];

export default function Pipeline() {
  const { selectedClient } = useClient();
  const { data: dealsResult, isLoading } = usePipelineDeals(selectedClient.slug);
  const { data: contactsResult } = usePipelineContacts(selectedClient.slug);
  const deals = dealsResult?.data;
  const contacts = contactsResult?.data;
  const isMock = dealsResult?.isMock || contactsResult?.isMock;

  const [selectedDeal, setSelectedDeal] = useState<DealDetail | null>(null);
  const [stageFilter] = useState("all");
  const [contactSearch, setContactSearch] = useState("");
  const [lifecycleFilter, setLifecycleFilter] = useState("all");
  const [sorting, setSorting] = useState<SortingState>([]);

  const filteredContacts = useMemo(() => {
    if (!contacts) return [];
    return contacts.filter((c) => {
      if (lifecycleFilter !== "all" && c.lifecycle_stage !== lifecycleFilter) return false;
      if (contactSearch && !c.name.toLowerCase().includes(contactSearch.toLowerCase()) && !c.company.toLowerCase().includes(contactSearch.toLowerCase())) return false;
      return true;
    });
  }, [contacts, lifecycleFilter, contactSearch]);

  const filteredContacts = useMemo(() => {
    if (!contacts) return [];
    return contacts.filter((c) => {
      if (lifecycleFilter !== "all" && c.lifecycle_stage !== lifecycleFilter) return false;
      if (contactSearch && !c.name.toLowerCase().includes(contactSearch.toLowerCase()) && !c.company.toLowerCase().includes(contactSearch.toLowerCase())) return false;
      return true;
    });
  }, [contacts, lifecycleFilter, contactSearch]);

  const contactTable = useReactTable({
    data: filteredContacts,
    columns: contactColumns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  if (isLoading) {
    return <div className="space-y-4">{Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-40 w-full" />)}</div>;
  }

  const dealsByStage = STAGES.map((stage) => ({
    stage,
    deals: (deals || []).filter((d) => d.stage === stage),
  }));

  if (!deals || deals.length === 0) {
    return (
      <EmptyState
        icon={GitPullRequest}
        title="No deals synced"
        description="Connect your HubSpot account in Settings to sync your pipeline."
      />
    );
  }

  return (
    <div className="space-y-6">
      <Tabs defaultValue="deals">
        <TabsList className="bg-muted">
          <TabsTrigger value="deals">Deal Board</TabsTrigger>
          <TabsTrigger value="contacts">Contacts</TabsTrigger>
        </TabsList>

        <TabsContent value="deals" className="mt-6">
          {/* Desktop: horizontal kanban, Mobile: vertical stack */}
          <ScrollArea className="w-full lg:block hidden">
            <div className="flex gap-3 min-w-max pb-4">
              {dealsByStage.map(({ stage, deals: stageDeals }) => (
                <div key={stage} className="w-[240px] flex-shrink-0">
                  <div className="flex items-center justify-between mb-3 px-1">
                    <h3 className="text-sm font-semibold">{stage}</h3>
                    <Badge variant="secondary" className="text-xs">{stageDeals.length}</Badge>
                  </div>
                  <div className="space-y-2">
                    {stageDeals.map((deal) => (
                      <DealCard
                        key={deal.id}
                        deal={deal}
                        onClick={() => {
                          const detail = mockDealDetails[deal.id];
                          setSelectedDeal(detail || { ...deal, risk_flags: [], recommended_next_steps: "No AI recommendations available.", activities: [] });
                        }}
                      />
                    ))}
                    {stageDeals.length === 0 && (
                      <div className="text-center py-8 text-xs text-muted-foreground">No deals</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
          {/* Mobile: vertical list grouped by stage */}
          <div className="lg:hidden space-y-6">
            {dealsByStage.map(({ stage, deals: stageDeals }) => (
              <div key={stage}>
                <div className="flex items-center justify-between mb-3 px-1">
                  <h3 className="text-sm font-semibold">{stage}</h3>
                  <Badge variant="secondary" className="text-xs">{stageDeals.length}</Badge>
                </div>
                <div className="space-y-2">
                  {stageDeals.map((deal) => (
                    <DealCard
                      key={deal.id}
                      deal={deal}
                      onClick={() => {
                        const detail = mockDealDetails[deal.id];
                        setSelectedDeal(detail || { ...deal, risk_flags: [], recommended_next_steps: "No AI recommendations available.", activities: [] });
                      }}
                    />
                  ))}
                  {stageDeals.length === 0 && (
                    <div className="text-center py-4 text-xs text-muted-foreground">No deals</div>
                  )}
                </div>
              </div>
            ))}
          </div>
          <DealDetailPanel deal={selectedDeal} onClose={() => setSelectedDeal(null)} />
        </TabsContent>

        <TabsContent value="contacts" className="mt-6 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <Select value={lifecycleFilter} onValueChange={setLifecycleFilter}>
              <SelectTrigger className="w-[160px] bg-card border-border"><SelectValue placeholder="Stage" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Stages</SelectItem>
                <SelectItem value="Lead">Lead</SelectItem>
                <SelectItem value="MQL">MQL</SelectItem>
                <SelectItem value="SQL">SQL</SelectItem>
                <SelectItem value="Customer">Customer</SelectItem>
              </SelectContent>
            </Select>
            <div className="relative flex-1 min-w-[200px] max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search name or company..." value={contactSearch} onChange={(e) => setContactSearch(e.target.value)} className="pl-9 bg-card border-border" />
            </div>
          </div>
          <Card className="bg-card border-border overflow-hidden">
            <CardContent className="p-0 overflow-x-auto">
              <Table>
                <TableHeader>
                  {contactTable.getHeaderGroups().map((hg) => (
                    <TableRow key={hg.id} className="border-border hover:bg-transparent">
                      {hg.headers.map((header) => (
                        <TableHead key={header.id}>{header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}</TableHead>
                      ))}
                    </TableRow>
                  ))}
                </TableHeader>
                <TableBody>
                  {contactTable.getRowModel().rows.length ? (
                    contactTable.getRowModel().rows.map((row) => (
                      <TableRow key={row.id} className="border-border hover:bg-muted/50">
                        {row.getVisibleCells().map((cell) => (
                          <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
                        ))}
                      </TableRow>
                    ))
                  ) : (
                    <TableRow><TableCell colSpan={contactColumns.length} className="h-24 text-center text-muted-foreground">No contacts found.</TableCell></TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}