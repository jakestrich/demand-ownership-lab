import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useClient } from "@/contexts/ClientContext";
import { useCampaigns } from "../hooks/useCampaigns";
import { MockDataBanner } from "../components/MockDataBanner";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
} from "@tanstack/react-table";
import { ArrowUpDown, Search, BarChart3 } from "lucide-react";
import { EmptyState } from "../components/EmptyState";
import type { Campaign } from "../types/dashboard";

// Google Ads SVG icon inline
const GoogleIcon = () => (
  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="#4285F4"><path d="M3.9998 22.9291C1.7908 22.9291 0 21.1383 0 18.9293s1.7908-3.9998 3.9998-3.9998 3.9998 1.7908 3.9998 3.9998-1.7908 3.9998-3.9998 3.9998zm19.4643-6.0004L15.4632 3.072C14.3586 1.1587 11.9121.5028 9.9988 1.6074S7.4295 5.1585 8.5341 7.0718l8.0009 13.8567c1.1046 1.9133 3.5511 2.5679 5.4644 1.4646 1.9134-1.1046 2.568-3.5511 1.4647-5.4644zM7.5137 4.8438L1.5645 15.1484A4.5 4.5 0 0 1 4 14.4297c2.5597-.0075 4.6248 2.1585 4.4941 4.7148l3.2168-5.5723-3.6094-6.25c-.4499-.7793-.6322-1.6394-.5878-2.4784z"/></svg>
);

const LinkedInIcon = () => (
  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="#0A66C2">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const columns: ColumnDef<Campaign>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => (
      <button className="flex items-center gap-1 hover:text-foreground" onClick={() => column.toggleSorting()}>
        Campaign <ArrowUpDown className="h-3 w-3" />
      </button>
    ),
    cell: ({ row }) => <span className="font-medium">{row.getValue("name")}</span>,
  },
  {
    accessorKey: "platform",
    header: ({ column }) => (
      <button className="flex items-center gap-1 hover:text-foreground" onClick={() => column.toggleSorting()}>
        Platform <ArrowUpDown className="h-3 w-3" />
      </button>
    ),
    cell: ({ row }) => (
      <div className="flex items-center gap-1.5">
        {row.getValue("platform") === "google" ? <GoogleIcon /> : <LinkedInIcon />}
        <span className="text-xs text-muted-foreground">{row.getValue("platform") === "google" ? "Google" : "LinkedIn"}</span>
      </div>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const active = row.getValue("status") === "active";
      return (
        <div className="flex items-center gap-1.5">
          <span className={`inline-block w-2 h-2 rounded-full ${active ? "bg-green-400" : "bg-muted-foreground"}`} />
          <span className="text-xs">{active ? "Active" : "Paused"}</span>
        </div>
      );
    },
  },
  {
    accessorKey: "budget",
    header: ({ column }) => (
      <button className="flex items-center gap-1 hover:text-foreground justify-end w-full" onClick={() => column.toggleSorting()}>
        Budget <ArrowUpDown className="h-3 w-3" />
      </button>
    ),
    cell: ({ row }) => <div className="text-right">${(row.getValue("budget") as number).toLocaleString()}/d</div>,
  },
  {
    accessorKey: "spend",
    header: ({ column }) => (
      <button className="flex items-center gap-1 hover:text-foreground justify-end w-full" onClick={() => column.toggleSorting()}>
        Spend <ArrowUpDown className="h-3 w-3" />
      </button>
    ),
    cell: ({ row }) => <div className="text-right font-medium">${(row.getValue("spend") as number).toLocaleString()}</div>,
  },
  {
    accessorKey: "impressions",
    header: ({ column }) => (
      <button className="flex items-center gap-1 hover:text-foreground justify-end w-full" onClick={() => column.toggleSorting()}>
        Impr. <ArrowUpDown className="h-3 w-3" />
      </button>
    ),
    cell: ({ row }) => <div className="text-right">{(row.getValue("impressions") as number).toLocaleString()}</div>,
  },
  {
    accessorKey: "clicks",
    header: ({ column }) => (
      <button className="flex items-center gap-1 hover:text-foreground justify-end w-full" onClick={() => column.toggleSorting()}>
        Clicks <ArrowUpDown className="h-3 w-3" />
      </button>
    ),
    cell: ({ row }) => <div className="text-right">{(row.getValue("clicks") as number).toLocaleString()}</div>,
  },
  {
    accessorKey: "conversions",
    header: ({ column }) => (
      <button className="flex items-center gap-1 hover:text-foreground justify-end w-full" onClick={() => column.toggleSorting()}>
        Conv. <ArrowUpDown className="h-3 w-3" />
      </button>
    ),
    cell: ({ row }) => <div className="text-right">{(row.getValue("conversions") as number).toFixed(1)}</div>,
  },
  {
    accessorKey: "cpa",
    header: ({ column }) => (
      <button className="flex items-center gap-1 hover:text-foreground justify-end w-full" onClick={() => column.toggleSorting()}>
        CPA <ArrowUpDown className="h-3 w-3" />
      </button>
    ),
    cell: ({ row }) => <div className="text-right">${(row.getValue("cpa") as number).toLocaleString()}</div>,
  },
  {
    accessorKey: "ctr",
    header: ({ column }) => (
      <button className="flex items-center gap-1 hover:text-foreground justify-end w-full" onClick={() => column.toggleSorting()}>
        CTR <ArrowUpDown className="h-3 w-3" />
      </button>
    ),
    cell: ({ row }) => <div className="text-right">{(row.getValue("ctr") as number).toFixed(2)}%</div>,
  },
  {
    accessorKey: "quality_score",
    header: "QS",
    cell: ({ row }) => {
      const qs = row.getValue("quality_score") as number | undefined;
      if (!qs) return <div className="text-center text-muted-foreground">—</div>;
      const color = qs >= 8 ? "text-green-400" : qs >= 5 ? "text-yellow-400" : "text-red-400";
      return <div className={`text-center font-medium ${color}`}>{qs}</div>;
    },
  },
];

export default function Campaigns() {
  const navigate = useNavigate();
  const { selectedClient, dateRange } = useClient();
  const { data: result, isLoading } = useCampaigns(selectedClient.slug, dateRange);
  const campaigns = result?.data;
  const isMock = result?.isMock;

  const [sorting, setSorting] = useState<SortingState>([{ id: "spend", desc: true }]);
  const [platformFilter, setPlatformFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredData = useMemo(() => {
    if (!campaigns) return [];
    return campaigns.filter((c) => {
      if (platformFilter !== "all" && c.platform !== platformFilter) return false;
      if (statusFilter !== "all" && c.status !== statusFilter) return false;
      if (searchQuery && !c.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      return true;
    });
  }, [campaigns, platformFilter, statusFilter, searchQuery]);

  const table = useReactTable({
    data: filteredData,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
      <MockDataBanner visible={isMock} />
        <div className="flex gap-3">
          <Skeleton className="h-10 w-40" />
          <Skeleton className="h-10 w-40" />
          <Skeleton className="h-10 w-64" />
        </div>
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <MockDataBanner visible={isMock} />
      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-3">
        <Select value={platformFilter} onValueChange={setPlatformFilter}>
          <SelectTrigger className="w-[160px] bg-card border-border">
            <SelectValue placeholder="Platform" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Platforms</SelectItem>
            <SelectItem value="google">Google Ads</SelectItem>
            <SelectItem value="linkedin">LinkedIn Ads</SelectItem>
          </SelectContent>
        </Select>

        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[140px] bg-card border-border">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="paused">Paused</SelectItem>
          </SelectContent>
        </Select>

        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search campaigns..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-card border-border"
          />
        </div>
      </div>

      {/* Table */}
      <Card className="bg-card border-border overflow-hidden">
        <CardContent className="p-0 overflow-x-auto">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((hg) => (
                <TableRow key={hg.id} className="border-border hover:bg-transparent">
                  {hg.headers.map((header) => (
                    <TableHead key={header.id}>
                      {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows.length ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow
                    key={row.id}
                    className="border-border cursor-pointer hover:bg-muted/50"
                    onClick={() => navigate(`/campaigns/${row.original.id}`)}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={columns.length} className="p-0">
                    <EmptyState
                      icon={BarChart3}
                      title="No campaigns yet"
                      description="Connect your Google Ads or LinkedIn Ads account in Settings to start tracking campaigns."
                    />
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
