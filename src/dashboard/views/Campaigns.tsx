import { useState } from "react";
import { useClient } from "@/contexts/ClientContext";
import { useCampaigns, type GoogleCampaign, type LinkedInCampaign } from "../hooks/useCampaigns";
import { useAdGroups, useAds, useKeywords, useLinkedInCreatives, type AdGroup } from "../hooks/useDrillDown";
import { useDateRange } from "../hooks/useDateRange";
import { DateRangePicker } from "../components/DateRangePicker";
import { Skeleton } from "@/components/ui/skeleton";
import { BarChart3, ChevronRight, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

/* ── helpers ── */
function StatusBadge({ status }: { status: string }) {
  const s = status.toUpperCase();
  const cls =
    s === "ENABLED" || s === "ACTIVE" ? "bg-[hsla(142,71%,45%,0.15)] text-[hsl(142,71%,45%)]"
    : s === "PAUSED" ? "bg-[hsla(0,0%,50%,0.15)] text-[hsl(0,0%,60%)]"
    : s === "REMOVED" || s === "ARCHIVED" ? "bg-[hsla(0,72%,51%,0.15)] text-destructive"
    : "bg-[hsla(24,10%,55%,0.15)] text-muted-foreground";
  return <span className={`inline-flex text-[11px] font-semibold uppercase px-2 py-0.5 rounded-full ${cls}`}>{s}</span>;
}
function fmt(n?: number) { const v = n ?? 0; return v >= 1000 ? `${(v / 1000).toFixed(1)}K` : v.toLocaleString(); }
function currency(n?: number) { return `$${(n ?? 0).toFixed(2)}`; }
function pct(n?: number) { return `${((n ?? 0) * 100).toFixed(2)}%`; }

/* ── Keywords sub-section ── */
function KeywordsSection({ slug, campaignId, adGroupId, startDate, endDate }: { slug: string; campaignId: string; adGroupId: string; startDate?: string; endDate?: string }) {
  const { data, isLoading, error } = useKeywords(slug, campaignId, adGroupId, startDate, endDate);
  if (isLoading) return <div className="py-3 px-6 flex items-center gap-2 text-xs text-muted-foreground"><Loader2 className="h-3 w-3 animate-spin" />Loading keywords…</div>;
  if (error || !data?.keywords?.length) return <p className="py-3 px-6 text-xs text-muted-foreground">No keywords available</p>;
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs">
        <thead><tr className="border-b border-border">
          <th className="text-left px-4 py-2 font-semibold text-muted-foreground">Keyword</th>
          <th className="text-left px-4 py-2 font-semibold text-muted-foreground">Match</th>
          <th className="text-left px-4 py-2 font-semibold text-muted-foreground">Status</th>
          <th className="text-right px-4 py-2 font-semibold text-muted-foreground">Impr.</th>
          <th className="text-right px-4 py-2 font-semibold text-muted-foreground">Clicks</th>
          <th className="text-right px-4 py-2 font-semibold text-muted-foreground hidden sm:table-cell">CTR</th>
          <th className="text-right px-4 py-2 font-semibold text-muted-foreground">Cost</th>
          <th className="text-right px-4 py-2 font-semibold text-muted-foreground hidden sm:table-cell">QS</th>
        </tr></thead>
        <tbody>
          {data.keywords.map((k) => (
            <tr key={k.id} className="border-b border-border/50 bg-secondary/30">
              <td className="px-4 py-2 font-medium text-foreground max-w-[140px] truncate">{k.text}</td>
              <td className="px-4 py-2 text-muted-foreground">{k.matchType}</td>
              <td className="px-4 py-2"><StatusBadge status={k.status} /></td>
              <td className="px-4 py-2 text-right tabular-nums">{fmt(k.metrics.impressions)}</td>
              <td className="px-4 py-2 text-right tabular-nums">{fmt(k.metrics.clicks)}</td>
              <td className="px-4 py-2 text-right tabular-nums hidden sm:table-cell">{pct(k.metrics.ctr)}</td>
              <td className="px-4 py-2 text-right tabular-nums">{currency(k.metrics.cost)}</td>
              <td className="px-4 py-2 text-right tabular-nums hidden sm:table-cell">{k.metrics.qualityScore ?? "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ── Ads sub-section ── */
function AdsSection({ slug, campaignId, adGroupId, startDate, endDate }: { slug: string; campaignId: string; adGroupId: string; startDate?: string; endDate?: string }) {
  const { data, isLoading, error } = useAds(slug, campaignId, adGroupId, startDate, endDate);
  if (isLoading) return <div className="py-3 px-6 flex items-center gap-2 text-xs text-muted-foreground"><Loader2 className="h-3 w-3 animate-spin" />Loading ads…</div>;
  if (error || !data?.ads?.length) return <p className="py-3 px-6 text-xs text-muted-foreground">No ads available</p>;
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs">
        <thead><tr className="border-b border-border">
          <th className="text-left px-4 py-2 font-semibold text-muted-foreground">Headlines</th>
          <th className="text-left px-4 py-2 font-semibold text-muted-foreground">Type</th>
          <th className="text-left px-4 py-2 font-semibold text-muted-foreground">Status</th>
          <th className="text-right px-4 py-2 font-semibold text-muted-foreground">Impr.</th>
          <th className="text-right px-4 py-2 font-semibold text-muted-foreground">Clicks</th>
          <th className="text-right px-4 py-2 font-semibold text-muted-foreground hidden sm:table-cell">CTR</th>
          <th className="text-right px-4 py-2 font-semibold text-muted-foreground">Cost</th>
        </tr></thead>
        <tbody>
          {data.ads.map((a) => (
            <tr key={a.id} className="border-b border-border/50 bg-secondary/30">
              <td className="px-4 py-2 font-medium text-foreground max-w-[180px] truncate">{a.headlines?.join(" | ") || a.name || "—"}</td>
              <td className="px-4 py-2 text-muted-foreground">{a.type}</td>
              <td className="px-4 py-2"><StatusBadge status={a.status} /></td>
              <td className="px-4 py-2 text-right tabular-nums">{fmt(a.metrics.impressions)}</td>
              <td className="px-4 py-2 text-right tabular-nums">{fmt(a.metrics.clicks)}</td>
              <td className="px-4 py-2 text-right tabular-nums hidden sm:table-cell">{pct(a.metrics.ctr)}</td>
              <td className="px-4 py-2 text-right tabular-nums">{currency(a.metrics.cost)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ── Ad Group expanded row ── */
function AdGroupExpanded({ slug, campaignId, adGroup, startDate, endDate }: { slug: string; campaignId: string; adGroup: AdGroup; startDate?: string; endDate?: string }) {
  const [activeTab, setActiveTab] = useState<"ads" | "keywords">("ads");
  return (
    <tr>
      <td colSpan={8} className="p-0">
        <div className="bg-secondary/20 border-t border-border/50 pl-6 sm:pl-12">
          <div className="flex gap-1 p-2">
            <button onClick={() => setActiveTab("ads")} className={cn("px-3 py-1 text-[11px] rounded-md font-medium", activeTab === "ads" ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground")}>Ads</button>
            <button onClick={() => setActiveTab("keywords")} className={cn("px-3 py-1 text-[11px] rounded-md font-medium", activeTab === "keywords" ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground")}>Keywords</button>
          </div>
          {activeTab === "ads"
            ? <AdsSection slug={slug} campaignId={campaignId} adGroupId={adGroup.id} startDate={startDate} endDate={endDate} />
            : <KeywordsSection slug={slug} campaignId={campaignId} adGroupId={adGroup.id} startDate={startDate} endDate={endDate} />}
        </div>
      </td>
    </tr>
  );
}

/* ── Ad Groups for a Google campaign ── */
function GoogleAdGroups({ slug, campaignId, startDate, endDate }: { slug: string; campaignId: string; startDate?: string; endDate?: string }) {
  const { data, isLoading, error } = useAdGroups(slug, campaignId, startDate, endDate);
  const [expandedAg, setExpandedAg] = useState<string | null>(null);

  if (isLoading) return <tr><td colSpan={8} className="py-4 text-center"><Loader2 className="h-4 w-4 animate-spin inline mr-2" /><span className="text-xs text-muted-foreground">Loading ad groups…</span></td></tr>;
  if (error || !data?.adGroups?.length) return <tr><td colSpan={8} className="py-4 text-center text-xs text-muted-foreground">No ad groups available</td></tr>;

  return (
    <>
      {data.adGroups.map((ag) => (
        <>
          <tr
            key={ag.id}
            className="border-b border-border/50 bg-secondary/40 hover:bg-secondary/60 cursor-pointer transition-colors"
            onClick={() => setExpandedAg(expandedAg === ag.id ? null : ag.id)}
          >
            <td className="px-4 py-2.5 pl-6 sm:pl-10 text-sm text-foreground flex items-center gap-1.5">
              <ChevronRight className={cn("h-3 w-3 text-muted-foreground transition-transform shrink-0", expandedAg === ag.id && "rotate-90")} />
              <span className="truncate max-w-[120px] sm:max-w-none">{ag.name}</span>
            </td>
            <td className="px-4 py-2.5"><StatusBadge status={ag.status} /></td>
            <td className="px-4 py-2.5 text-right tabular-nums text-xs">{fmt(ag.metrics.impressions)}</td>
            <td className="px-4 py-2.5 text-right tabular-nums text-xs">{fmt(ag.metrics.clicks)}</td>
            <td className="px-4 py-2.5 text-right tabular-nums text-xs font-medium">{currency(ag.metrics.cost)}</td>
            <td className="px-4 py-2.5 text-right tabular-nums text-xs hidden sm:table-cell">{ag.metrics.conversions}</td>
            <td className="px-4 py-2.5 text-right tabular-nums text-xs hidden sm:table-cell">{pct(ag.metrics.ctr)}</td>
            <td className="px-4 py-2.5 text-right tabular-nums text-xs hidden sm:table-cell">{currency(ag.metrics.cpc)}</td>
          </tr>
          {expandedAg === ag.id && <AdGroupExpanded slug={slug} campaignId={campaignId} adGroup={ag} startDate={startDate} endDate={endDate} />}
        </>
      ))}
    </>
  );
}

/* ── LinkedIn Creatives ── */
function LinkedInCreatives({ slug, campaignId }: { slug: string; campaignId: string }) {
  const { data, isLoading, error } = useLinkedInCreatives(slug, campaignId);
  if (isLoading) return <tr><td colSpan={5} className="py-4 text-center"><Loader2 className="h-4 w-4 animate-spin inline mr-2" /><span className="text-xs text-muted-foreground">Loading creatives…</span></td></tr>;
  if (error || !data?.creatives?.length) return <tr><td colSpan={5} className="py-4 text-center text-xs text-muted-foreground">No creatives available</td></tr>;
  return (
    <>
      {data.creatives.map((c) => (
        <tr key={c.id} className="border-b border-border/50 bg-secondary/40">
          <td colSpan={5} className="px-4 py-2.5 pl-6 sm:pl-10 text-xs text-foreground">{c.content || `Creative ${c.id}`}</td>
        </tr>
      ))}
    </>
  );
}

/* ── Main ── */
export default function Campaigns() {
  const { selectedClient } = useClient();
  const dateRange = useDateRange();
  const { data, isLoading, error } = useCampaigns(selectedClient.slug, dateRange.startStr, dateRange.endStr);
  const [tab, setTab] = useState<"google" | "linkedin">("google");
  const [expandedGoogle, setExpandedGoogle] = useState<string | null>(null);
  const [expandedLinkedin, setExpandedLinkedin] = useState<string | null>(null);

  const googleCampaigns = data?.google?.campaigns ?? [];
  const linkedinCampaigns = data?.linkedin?.campaigns ?? [];

  return (
    <div className="space-y-4">
      {/* Header: tabs + date picker */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex gap-1 bg-secondary rounded-lg p-1 w-fit">
          <button onClick={() => setTab("google")} className={cn("px-3 py-1.5 text-xs font-medium rounded-md transition-colors", tab === "google" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground")}>
            Google ({googleCampaigns.length})
          </button>
          <button onClick={() => setTab("linkedin")} className={cn("px-3 py-1.5 text-xs font-medium rounded-md transition-colors", tab === "linkedin" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground")}>
            LinkedIn ({linkedinCampaigns.length})
          </button>
        </div>
        <div className="sm:ml-auto">
          <DateRangePicker preset={dateRange.preset} startDate={dateRange.startDate} endDate={dateRange.endDate} label={dateRange.label} onPreset={dateRange.setPreset} onCustomRange={dateRange.setCustomRange} />
        </div>
      </div>

      {isLoading && <div className="space-y-3"><Skeleton className="h-10 w-full bg-card" /><Skeleton className="h-64 w-full bg-card" /></div>}

      {error && (
        <div className="text-center py-16">
          <BarChart3 className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">Failed to load campaigns.</p>
        </div>
      )}

      {/* Google Tab */}
      {!isLoading && !error && tab === "google" && (
        <div className="bg-card rounded-xl border border-border shadow-[0_1px_3px_rgba(0,0,0,0.3)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Campaign</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Impr.</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Clicks</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Cost</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground hidden sm:table-cell">Conv.</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground hidden sm:table-cell">CTR</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground hidden sm:table-cell">CPC</th>
                </tr>
              </thead>
              <tbody>
                {googleCampaigns.length === 0 ? (
                  <tr><td colSpan={8} className="px-4 py-12 text-center text-muted-foreground text-sm">No Google campaigns found</td></tr>
                ) : googleCampaigns.map((c) => (
                  <>
                    <tr
                      key={c.id}
                      className="border-b border-border hover:bg-secondary/50 cursor-pointer transition-colors"
                      onClick={() => setExpandedGoogle(expandedGoogle === c.id ? null : c.id)}
                    >
                      <td className="px-4 py-3 font-medium text-foreground flex items-center gap-1.5">
                        <ChevronRight className={cn("h-3.5 w-3.5 text-muted-foreground transition-transform shrink-0", expandedGoogle === c.id && "rotate-90")} />
                        <span className="truncate max-w-[140px] sm:max-w-none">{c.name}</span>
                      </td>
                      <td className="px-4 py-3"><StatusBadge status={c.status} /></td>
                      <td className="px-4 py-3 text-right tabular-nums">{fmt(c.metrics?.impressions)}</td>
                      <td className="px-4 py-3 text-right tabular-nums">{fmt(c.metrics?.clicks)}</td>
                      <td className="px-4 py-3 text-right font-medium tabular-nums">{currency(c.metrics?.cost)}</td>
                      <td className="px-4 py-3 text-right tabular-nums hidden sm:table-cell">{c.metrics?.conversions ?? 0}</td>
                      <td className="px-4 py-3 text-right tabular-nums hidden sm:table-cell">{pct(c.metrics?.ctr)}</td>
                      <td className="px-4 py-3 text-right tabular-nums hidden sm:table-cell">{currency(c.metrics?.cpc)}</td>
                    </tr>
                    {expandedGoogle === c.id && (
                      <GoogleAdGroups slug={selectedClient.slug} campaignId={c.id} startDate={dateRange.startStr} endDate={dateRange.endStr} />
                    )}
                  </>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* LinkedIn Tab */}
      {!isLoading && !error && tab === "linkedin" && (
        <div className="bg-card rounded-xl border border-border shadow-[0_1px_3px_rgba(0,0,0,0.3)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Campaign</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Impr.</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Clicks</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Cost</th>
                </tr>
              </thead>
              <tbody>
                {linkedinCampaigns.length === 0 ? (
                  <tr><td colSpan={5} className="px-4 py-12 text-center text-muted-foreground text-sm">No LinkedIn campaigns found</td></tr>
                ) : linkedinCampaigns.map((c) => (
                  <>
                    <tr
                      key={c.id}
                      className="border-b border-border hover:bg-secondary/50 cursor-pointer transition-colors"
                      onClick={() => setExpandedLinkedin(expandedLinkedin === c.id ? null : c.id)}
                    >
                      <td className="px-4 py-3 font-medium text-foreground flex items-center gap-1.5">
                        <ChevronRight className={cn("h-3.5 w-3.5 text-muted-foreground transition-transform shrink-0", expandedLinkedin === c.id && "rotate-90")} />
                        <span className="truncate max-w-[140px] sm:max-w-none">{c.name}</span>
                      </td>
                      <td className="px-4 py-3"><StatusBadge status={c.status} /></td>
                      <td className="px-4 py-3 text-right tabular-nums">{fmt(c.metrics?.impressions)}</td>
                      <td className="px-4 py-3 text-right tabular-nums">{fmt(c.metrics?.clicks)}</td>
                      <td className="px-4 py-3 text-right font-medium tabular-nums">{currency(c.metrics?.costInUsd)}</td>
                    </tr>
                    {expandedLinkedin === c.id && (
                      <LinkedInCreatives slug={selectedClient.slug} campaignId={c.id} />
                    )}
                  </>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
