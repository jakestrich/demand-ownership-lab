import { useState, useMemo, Fragment } from "react";
import { useClient } from "@/contexts/ClientContext";
import { useCampaigns, type GoogleCampaign, type LinkedInCampaign } from "../hooks/useCampaigns";
import { useAdGroups, useAds, useKeywords, useLinkedInCreatives, type AdGroup } from "../hooks/useDrillDown";
import { useDateRange } from "../hooks/useDateRange";
import { DateRangePicker } from "../components/DateRangePicker";
import { ErrorCard } from "../components/ErrorCard";
import { SkeletonTable } from "../components/SkeletonShimmer";
import { ChevronRight, ChevronUp, ChevronDown, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";

/* ── helpers ── */
function StatusBadge({ status }: { status: string }) {
  const s = status.toUpperCase();
  const cls =
    s === "ENABLED" || s === "ACTIVE" ? "bg-[hsla(142,71%,45%,0.1)] text-[#4ade80]"
    : s === "PAUSED" ? "bg-[hsla(38,92%,50%,0.15)] text-[#F59E0B]"
    : s === "DRAFT" || s === "REMOVED" ? "bg-muted text-muted-foreground"
    : "bg-muted text-muted-foreground";
  return <span className={`inline-flex text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full ${cls}`}>{s}</span>;
}

function fmt(n?: number) { const v = n ?? 0; return v >= 1000 ? `${(v / 1000).toFixed(1)}K` : v.toLocaleString(); }
function currency(n?: number) { return `$${(n ?? 0).toFixed(2)}`; }
function pct(n?: number) { return `${((n ?? 0) * 100).toFixed(2)}%`; }

type SortDir = "asc" | "desc" | null;
function useSortState<T>(defaultCol: keyof T) {
  const [sortCol, setSortCol] = useState<keyof T>(defaultCol);
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const toggle = (col: keyof T) => {
    if (sortCol === col) {
      if (sortDir === "desc") setSortDir("asc");
      else if (sortDir === "asc") { setSortDir(null); setSortCol(defaultCol); setSortDir("desc"); }
      else setSortDir("desc");
    } else { setSortCol(col); setSortDir("desc"); }
  };
  return { sortCol, sortDir, toggle };
}

function SortHeader({ label, active, dir, onClick }: { label: string; active: boolean; dir: SortDir; onClick: () => void }) {
  return (
    <th className="text-right px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.07em] text-muted-foreground cursor-pointer select-none hover:text-foreground transition-colors" onClick={onClick}>
      <span className="inline-flex items-center gap-0.5">
        {label}
        {active && dir && (dir === "asc" ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />)}
      </span>
    </th>
  );
}

function SortHeaderLeft({ label, active, dir, onClick }: { label: string; active: boolean; dir: SortDir; onClick: () => void }) {
  return (
    <th className="text-left px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.07em] text-muted-foreground cursor-pointer select-none hover:text-foreground transition-colors" onClick={onClick}>
      <span className="inline-flex items-center gap-0.5">
        {label}
        {active && dir && (dir === "asc" ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />)}
      </span>
    </th>
  );
}

function sortArray<T>(arr: T[], col: keyof T, dir: SortDir): T[] {
  if (!dir) return arr;
  return [...arr].sort((a, b) => {
    const av = a[col]; const bv = b[col];
    const an = typeof av === "number" ? av : typeof av === "string" ? av : 0;
    const bn = typeof bv === "number" ? bv : typeof bv === "string" ? bv : 0;
    if (an < bn) return dir === "asc" ? -1 : 1;
    if (an > bn) return dir === "asc" ? 1 : -1;
    return 0;
  });
}

/* ── Mobile campaign card ── */
function MobileCampaignCard({ name, status, metrics, onClick }: { name: string; status: string; metrics: Record<string, string>; onClick: () => void }) {
  return (
    <button onClick={onClick} className="w-full text-left bg-card rounded-xl border border-border p-4 hover:border-[hsla(43,100%,57%,0.25)] transition-colors">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[13px] font-medium text-foreground truncate flex-1 mr-2">{name}</span>
        <StatusBadge status={status} />
      </div>
      <div className="grid grid-cols-2 gap-y-1.5 gap-x-4">
        {Object.entries(metrics).map(([k, v]) => (
          <div key={k} className="flex justify-between text-[11px]">
            <span className="text-muted-foreground">{k}</span>
            <span className="text-foreground tabular-nums">{v}</span>
          </div>
        ))}
      </div>
    </button>
  );
}

/* ── Keywords ── */
function KeywordsSection({ slug, campaignId, adGroupId, startDate, endDate }: { slug: string; campaignId: string; adGroupId: string; startDate?: string; endDate?: string }) {
  const { data, isLoading, error } = useKeywords(slug, campaignId, adGroupId, startDate, endDate);
  if (isLoading) return <div className="py-3 px-6 flex items-center gap-2 text-xs text-muted-foreground"><Loader2 className="h-3 w-3 animate-spin" />Loading keywords…</div>;
  if (error || !data?.keywords?.length) return <p className="py-3 px-6 text-xs text-muted-foreground">No data available</p>;
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs">
        <thead><tr className="border-b border-border">
          <th className="text-left px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.07em] text-muted-foreground">Keyword</th>
          <th className="text-left px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.07em] text-muted-foreground">Match</th>
          <th className="text-left px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.07em] text-muted-foreground">Status</th>
          <th className="text-right px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.07em] text-muted-foreground">Impr.</th>
          <th className="text-right px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.07em] text-muted-foreground">Clicks</th>
          <th className="text-right px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.07em] text-muted-foreground">Cost</th>
          <th className="text-right px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.07em] text-muted-foreground hidden sm:table-cell">QS</th>
        </tr></thead>
        <tbody>{data.keywords.map((k) => (
          <tr key={k.id} className="border-b border-border/50 hover:bg-muted/50 transition-colors">
            <td className="px-3 py-[11px] font-medium text-foreground max-w-[140px] truncate">{k.text}</td>
            <td className="px-3 py-[11px]"><span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-muted text-muted-foreground">{k.matchType}</span></td>
            <td className="px-3 py-[11px]"><StatusBadge status={k.status} /></td>
            <td className="px-3 py-[11px] text-right tabular-nums">{fmt(k.metrics.impressions)}</td>
            <td className="px-3 py-[11px] text-right tabular-nums">{fmt(k.metrics.clicks)}</td>
            <td className="px-3 py-[11px] text-right tabular-nums">{currency(k.metrics.cost)}</td>
            <td className="px-3 py-[11px] text-right tabular-nums hidden sm:table-cell">{k.metrics.qualityScore ?? "—"}</td>
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}

/* ── Ads ── */
function AdsSection({ slug, campaignId, adGroupId, startDate, endDate }: { slug: string; campaignId: string; adGroupId: string; startDate?: string; endDate?: string }) {
  const { data, isLoading, error } = useAds(slug, campaignId, adGroupId, startDate, endDate);
  if (isLoading) return <div className="py-3 px-6 flex items-center gap-2 text-xs text-muted-foreground"><Loader2 className="h-3 w-3 animate-spin" />Loading ads…</div>;
  if (error || !data?.ads?.length) return <p className="py-3 px-6 text-xs text-muted-foreground">No data available</p>;
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs">
        <thead><tr className="border-b border-border">
          <th className="text-left px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.07em] text-muted-foreground">Headlines</th>
          <th className="text-left px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.07em] text-muted-foreground">Type</th>
          <th className="text-left px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.07em] text-muted-foreground">Status</th>
          <th className="text-right px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.07em] text-muted-foreground">Impr.</th>
          <th className="text-right px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.07em] text-muted-foreground">Clicks</th>
          <th className="text-right px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.07em] text-muted-foreground">Cost</th>
        </tr></thead>
        <tbody>{data.ads.map((a) => (
          <tr key={a.id} className="border-b border-border/50 hover:bg-muted/50 transition-colors">
            <td className="px-3 py-[11px] font-medium text-foreground max-w-[180px] truncate">{a.headlines?.join(" | ") || a.name || "—"}</td>
            <td className="px-3 py-[11px]"><span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-muted text-muted-foreground">{a.type}</span></td>
            <td className="px-3 py-[11px]"><StatusBadge status={a.status} /></td>
            <td className="px-3 py-[11px] text-right tabular-nums">{fmt(a.metrics.impressions)}</td>
            <td className="px-3 py-[11px] text-right tabular-nums">{fmt(a.metrics.clicks)}</td>
            <td className="px-3 py-[11px] text-right tabular-nums">{currency(a.metrics.cost)}</td>
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}

/* ── Ad Group expanded ── */
function AdGroupExpanded({ slug, campaignId, adGroup, startDate, endDate }: { slug: string; campaignId: string; adGroup: AdGroup; startDate?: string; endDate?: string }) {
  const [activeTab, setActiveTab] = useState<"ads" | "keywords">("ads");
  return (
    <tr>
      <td colSpan={99} className="p-0">
        <div className="bg-secondary/20 border-t border-border/50 pl-6 md:pl-12">
          <div className="flex gap-1 p-2">
            <button onClick={() => setActiveTab("ads")} className={cn("px-3 py-1 text-[11px] rounded-md font-medium", activeTab === "ads" ? "bg-[hsla(43,100%,57%,0.12)] text-[hsl(var(--gold))]" : "text-muted-foreground hover:text-foreground")}> Ads</button>
            <button onClick={() => setActiveTab("keywords")} className={cn("px-3 py-1 text-[11px] rounded-md font-medium", activeTab === "keywords" ? "bg-[hsla(43,100%,57%,0.12)] text-[hsl(var(--gold))]" : "text-muted-foreground hover:text-foreground")}>Keywords</button>
          </div>
          {activeTab === "ads" ? <AdsSection slug={slug} campaignId={campaignId} adGroupId={adGroup.id} startDate={startDate} endDate={endDate} /> : <KeywordsSection slug={slug} campaignId={campaignId} adGroupId={adGroup.id} startDate={startDate} endDate={endDate} />}
        </div>
      </td>
    </tr>
  );
}

/* ── Ad Groups ── */
function GoogleAdGroups({ slug, campaignId, startDate, endDate }: { slug: string; campaignId: string; startDate?: string; endDate?: string }) {
  const { data, isLoading, error } = useAdGroups(slug, campaignId, startDate, endDate);
  const [expandedAg, setExpandedAg] = useState<string | null>(null);

  if (isLoading) return <tr><td colSpan={99} className="py-4 text-center"><Loader2 className="h-4 w-4 animate-spin inline mr-2" /><span className="text-xs text-muted-foreground">Loading ad groups…</span></td></tr>;
  if (error || !data?.adGroups?.length) return <tr><td colSpan={99} className="py-4 text-center text-xs text-muted-foreground">No data available</td></tr>;

  return (
    <>
      {data.adGroups.map((ag) => (
        <Fragment key={ag.id}>
          <tr className="border-b border-border/50 bg-secondary/30 hover:bg-secondary/50 cursor-pointer transition-colors" onClick={() => setExpandedAg(expandedAg === ag.id ? null : ag.id)}>
            <td className="px-3 py-[11px] pl-6 md:pl-10 text-[13px] text-foreground">
              <span className="flex items-center gap-1.5">
                <ChevronRight className={cn("h-3 w-3 text-muted-foreground transition-transform shrink-0", expandedAg === ag.id && "rotate-90")} />
                <span className="truncate max-w-[120px] sm:max-w-none">{ag.name}</span>
              </span>
            </td>
            <td className="px-3 py-[11px]"><StatusBadge status={ag.status} /></td>
            <td className="px-3 py-[11px] text-right tabular-nums text-[11px]">{fmt(ag.metrics.impressions)}</td>
            <td className="px-3 py-[11px] text-right tabular-nums text-[11px]">{fmt(ag.metrics.clicks)}</td>
            <td className="px-3 py-[11px] text-right tabular-nums text-[11px] hidden sm:table-cell">{pct(ag.metrics.ctr)}</td>
            <td className="px-3 py-[11px] text-right tabular-nums text-[11px] font-medium">{currency(ag.metrics.cost)}</td>
            <td className="px-3 py-[11px] text-right tabular-nums text-[11px] hidden sm:table-cell">{ag.metrics.conversions}</td>
            <td className="px-3 py-[11px] text-right tabular-nums text-[11px] hidden sm:table-cell">{currency(ag.metrics.cpc)}</td>
          </tr>
          {expandedAg === ag.id && <AdGroupExpanded slug={slug} campaignId={campaignId} adGroup={ag} startDate={startDate} endDate={endDate} />}
        </Fragment>
      ))}
    </>
  );
}

/* ── LinkedIn Creatives ── */
function LinkedInCreatives({ slug, campaignId }: { slug: string; campaignId: string }) {
  const { data, isLoading, error } = useLinkedInCreatives(slug, campaignId);
  if (isLoading) return <tr><td colSpan={99} className="py-4 text-center"><Loader2 className="h-4 w-4 animate-spin inline mr-2" /><span className="text-xs text-muted-foreground">Loading creatives…</span></td></tr>;
  if (error || !data?.creatives?.length) return <tr><td colSpan={99} className="py-4 text-center text-xs text-muted-foreground">No data available</td></tr>;
  return (
    <>
      {data.creatives.map((c) => (
        <tr key={c.id} className="border-b border-border/50 bg-secondary/30">
          <td colSpan={99} className="px-3 py-[11px] pl-6 md:pl-10 text-xs text-foreground">{c.content || `Creative ${c.id}`}</td>
        </tr>
      ))}
    </>
  );
}

/* ── Main ── */
export default function Campaigns() {
  const { selectedClient } = useClient();
  const dateRange = useDateRange();
  const { data, isLoading, error, refetch } = useCampaigns(selectedClient.slug, dateRange.startStr, dateRange.endStr);
  const [tab, setTab] = useState<"google" | "linkedin">("google");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "paused">("all");
  const [expandedGoogle, setExpandedGoogle] = useState<string | null>(null);
  const [expandedLinkedin, setExpandedLinkedin] = useState<string | null>(null);
  const isMobile = useIsMobile();

  const googleSort = useSortState<{ impressions: number }>("impressions" as any);
  const linkedinSort = useSortState<{ impressions: number }>("impressions" as any);

  const filterStatus = <T extends { status: string }>(arr: T[]): T[] => {
    if (statusFilter === "all") return arr;
    return arr.filter(c => {
      const s = c.status.toUpperCase();
      if (statusFilter === "active") return s === "ENABLED" || s === "ACTIVE";
      return s === "PAUSED";
    });
  };

  const googleCampaigns = useMemo(() => {
    const filtered = filterStatus(data?.google?.campaigns ?? []);
    const col = googleSort.sortCol as string;
    if (!googleSort.sortDir) return filtered;
    return [...filtered].sort((a, b) => {
      const am = (a.metrics as any)?.[col] ?? 0;
      const bm = (b.metrics as any)?.[col] ?? 0;
      return googleSort.sortDir === "asc" ? am - bm : bm - am;
    });
  }, [data, statusFilter, googleSort.sortCol, googleSort.sortDir]);

  const linkedinCampaigns = useMemo(() => {
    const filtered = filterStatus(data?.linkedin?.campaigns ?? []);
    const col = linkedinSort.sortCol as string;
    if (!linkedinSort.sortDir) return filtered;
    return [...filtered].sort((a, b) => {
      const am = (a.metrics as any)?.[col] ?? 0;
      const bm = (b.metrics as any)?.[col] ?? 0;
      return linkedinSort.sortDir === "asc" ? am - bm : bm - am;
    });
  }, [data, statusFilter, linkedinSort.sortCol, linkedinSort.sortDir]);

  const gCols: { key: string; label: string; align: "left" | "right"; hide?: boolean }[] = [
    { key: "name", label: "Campaign", align: "left" },
    { key: "status", label: "Status", align: "left" },
    { key: "impressions", label: "Impr.", align: "right" },
    { key: "clicks", label: "Clicks", align: "right" },
    { key: "ctr", label: "CTR", align: "right", hide: true },
    { key: "cost", label: "Cost", align: "right" },
    { key: "conversions", label: "Conv.", align: "right", hide: true },
    { key: "cpc", label: "CPC", align: "right", hide: true },
  ];

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex gap-1 bg-secondary rounded-lg p-1 w-fit">
          <button onClick={() => setTab("google")} className={cn("px-3 py-1.5 text-xs font-medium rounded-md transition-colors", tab === "google" ? "bg-[hsl(var(--gold))] text-[hsl(var(--primary-foreground))] shadow-sm" : "text-muted-foreground hover:text-foreground")}>
            Google ({(data?.google?.campaigns ?? []).length})
          </button>
          <button onClick={() => setTab("linkedin")} className={cn("px-3 py-1.5 text-xs font-medium rounded-md transition-colors", tab === "linkedin" ? "bg-[hsl(var(--gold))] text-[hsl(var(--primary-foreground))] shadow-sm" : "text-muted-foreground hover:text-foreground")}>
            LinkedIn ({(data?.linkedin?.campaigns ?? []).length})
          </button>
        </div>

        {/* Status filter */}
        <div className="flex gap-1">
          {(["all", "active", "paused"] as const).map(s => (
            <button key={s} onClick={() => setStatusFilter(s)} className={cn(
              "px-3 py-1.5 text-xs font-medium rounded-full border transition-colors capitalize",
              statusFilter === s ? "border-[hsl(var(--gold))] text-[hsl(var(--gold))] bg-[hsla(43,100%,57%,0.1)]" : "border-border text-muted-foreground hover:text-foreground hover:border-muted-foreground"
            )}>{s}</button>
          ))}
        </div>

        <div className="sm:ml-auto">
          <DateRangePicker preset={dateRange.preset} startDate={dateRange.startDate} endDate={dateRange.endDate} label={dateRange.label} onPreset={dateRange.setPreset} onCustomRange={dateRange.setCustomRange} />
        </div>
      </div>

      {isLoading && <SkeletonTable />}
      {error && <ErrorCard message="Failed to load campaigns." onRetry={() => refetch()} />}

      {/* Google Tab */}
      {!isLoading && !error && tab === "google" && (
        isMobile ? (
          <div className="space-y-3">
            {googleCampaigns.length === 0 ? <p className="text-center py-12 text-[13px] text-muted-foreground">No Google campaigns found</p> : googleCampaigns.map(c => (
              <MobileCampaignCard key={c.id} name={c.name} status={c.status} onClick={() => setExpandedGoogle(expandedGoogle === c.id ? null : c.id)} metrics={{ Impr: fmt(c.metrics?.impressions), Clicks: fmt(c.metrics?.clicks), Cost: currency(c.metrics?.cost), Conv: String(c.metrics?.conversions ?? 0) }} />
            ))}
          </div>
        ) : (
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-[13px]">
                <thead>
                  <tr className="border-b border-border">
                    <SortHeaderLeft label="Campaign" active={googleSort.sortCol === "name"} dir={googleSort.sortCol === "name" ? googleSort.sortDir : null} onClick={() => googleSort.toggle("name" as any)} />
                    <th className="text-left px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.07em] text-muted-foreground">Status</th>
                    {gCols.slice(2).map(col => (
                      <SortHeader key={col.key} label={col.label} active={googleSort.sortCol === col.key} dir={googleSort.sortCol === col.key ? googleSort.sortDir : null} onClick={() => googleSort.toggle(col.key as any)} />
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {googleCampaigns.length === 0 ? (
                    <tr><td colSpan={99} className="px-3 py-12 text-center text-muted-foreground text-[13px]">No Google campaigns found</td></tr>
                  ) : googleCampaigns.map((c) => (
                    <Fragment key={c.id}>
                      <tr className="border-b border-border/50 hover:bg-muted/50 cursor-pointer transition-colors" onClick={() => setExpandedGoogle(expandedGoogle === c.id ? null : c.id)}>
                        <td className="px-3 py-[11px] font-medium text-foreground">
                          <span className="flex items-center gap-1.5">
                            <ChevronRight className={cn("h-3.5 w-3.5 text-muted-foreground transition-transform shrink-0", expandedGoogle === c.id && "rotate-90")} />
                            <span className="truncate max-w-[200px]">{c.name}</span>
                          </span>
                        </td>
                        <td className="px-3 py-[11px]"><StatusBadge status={c.status} /></td>
                        <td className="px-3 py-[11px] text-right tabular-nums">{fmt(c.metrics?.impressions)}</td>
                        <td className="px-3 py-[11px] text-right tabular-nums">{fmt(c.metrics?.clicks)}</td>
                        <td className="px-3 py-[11px] text-right tabular-nums hidden sm:table-cell">{pct(c.metrics?.ctr)}</td>
                        <td className="px-3 py-[11px] text-right font-medium tabular-nums">{currency(c.metrics?.cost)}</td>
                        <td className="px-3 py-[11px] text-right tabular-nums hidden sm:table-cell">{c.metrics?.conversions ?? 0}</td>
                        <td className="px-3 py-[11px] text-right tabular-nums hidden sm:table-cell">{currency(c.metrics?.cpc)}</td>
                      </tr>
                      {expandedGoogle === c.id && <GoogleAdGroups slug={selectedClient.slug} campaignId={c.id} startDate={dateRange.startStr} endDate={dateRange.endStr} />}
                    </Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )
      )}

      {/* LinkedIn Tab */}
      {!isLoading && !error && tab === "linkedin" && (
        isMobile ? (
          <div className="space-y-3">
            {linkedinCampaigns.length === 0 ? <p className="text-center py-12 text-[13px] text-muted-foreground">No LinkedIn campaigns found</p> : linkedinCampaigns.map(c => (
              <MobileCampaignCard key={c.id} name={c.name} status={c.status} onClick={() => setExpandedLinkedin(expandedLinkedin === c.id ? null : c.id)} metrics={{ Impr: fmt(c.metrics?.impressions), Clicks: fmt(c.metrics?.clicks), Cost: currency(c.metrics?.costInUsd) }} />
            ))}
          </div>
        ) : (
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-[13px]">
                <thead>
                  <tr className="border-b border-border">
                    <SortHeaderLeft label="Campaign" active={linkedinSort.sortCol === "name"} dir={linkedinSort.sortCol === "name" ? linkedinSort.sortDir : null} onClick={() => linkedinSort.toggle("name" as any)} />
                    <th className="text-left px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.07em] text-muted-foreground">Status</th>
                    <SortHeader label="Impr." active={linkedinSort.sortCol === "impressions"} dir={linkedinSort.sortCol === "impressions" ? linkedinSort.sortDir : null} onClick={() => linkedinSort.toggle("impressions" as any)} />
                    <SortHeader label="Clicks" active={linkedinSort.sortCol === "clicks"} dir={linkedinSort.sortCol === "clicks" ? linkedinSort.sortDir : null} onClick={() => linkedinSort.toggle("clicks" as any)} />
                    <SortHeader label="Cost" active={linkedinSort.sortCol === "costInUsd"} dir={linkedinSort.sortCol === "costInUsd" ? linkedinSort.sortDir : null} onClick={() => linkedinSort.toggle("costInUsd" as any)} />
                  </tr>
                </thead>
                <tbody>
                  {linkedinCampaigns.length === 0 ? (
                    <tr><td colSpan={5} className="px-3 py-12 text-center text-muted-foreground text-[13px]">No LinkedIn campaigns found</td></tr>
                  ) : linkedinCampaigns.map((c) => (
                    <Fragment key={c.id}>
                      <tr className="border-b border-border/50 hover:bg-muted/50 cursor-pointer transition-colors" onClick={() => setExpandedLinkedin(expandedLinkedin === c.id ? null : c.id)}>
                        <td className="px-3 py-[11px] font-medium text-foreground">
                          <span className="flex items-center gap-1.5">
                            <ChevronRight className={cn("h-3.5 w-3.5 text-muted-foreground transition-transform shrink-0", expandedLinkedin === c.id && "rotate-90")} />
                            <span className="truncate max-w-[200px]">{c.name}</span>
                          </span>
                        </td>
                        <td className="px-3 py-[11px]"><StatusBadge status={c.status} /></td>
                        <td className="px-3 py-[11px] text-right tabular-nums">{fmt(c.metrics?.impressions)}</td>
                        <td className="px-3 py-[11px] text-right tabular-nums">{fmt(c.metrics?.clicks)}</td>
                        <td className="px-3 py-[11px] text-right font-medium tabular-nums">{currency(c.metrics?.costInUsd)}</td>
                      </tr>
                      {expandedLinkedin === c.id && <LinkedInCreatives slug={selectedClient.slug} campaignId={c.id} />}
                    </Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )
      )}
    </div>
  );
}
