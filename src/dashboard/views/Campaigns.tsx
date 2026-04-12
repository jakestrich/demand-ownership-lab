import { useState } from "react";
import { useClient } from "@/contexts/ClientContext";
import { useCampaigns, type GoogleCampaign, type LinkedInCampaign } from "../hooks/useCampaigns";
import { useAdGroups, useAds, useKeywords, useLinkedInCreatives, type AdGroup } from "../hooks/useDrillDown";
import { useDateRange } from "../hooks/useDateRange";
import { DateRangePicker } from "../components/DateRangePicker";
import { Skeleton } from "@/components/ui/skeleton";
import { BarChart3, ChevronRight, ChevronDown, Loader2 } from "lucide-react";

/* ── Helpers ── */
function StatusBadge({ status }: { status: string }) {
  const s = status.toUpperCase();
  let classes = "";
  if (s === "ENABLED" || s === "ACTIVE") classes = "bg-[hsla(142,71%,45%,0.15)] text-[hsl(142,71%,45%)]";
  else if (s === "PAUSED") classes = "bg-[hsla(0,0%,50%,0.15)] text-[hsl(0,0%,60%)]";
  else if (s === "DRAFT") classes = "bg-[hsla(24,10%,55%,0.15)] text-muted-foreground";
  else if (s === "REMOVED" || s === "ARCHIVED") classes = "bg-[hsla(0,72%,51%,0.15)] text-destructive";
  else classes = "bg-[hsla(24,10%,55%,0.15)] text-muted-foreground";
  return <span className={`inline-flex items-center text-[11px] font-semibold uppercase px-2.5 py-1 rounded-full ${classes}`}>{s}</span>;
}

function fmt(n?: number) { const v = n ?? 0; return v >= 1000 ? `${(v / 1000).toFixed(1)}K` : v.toLocaleString(); }
function currency(n?: number) { return `$${(n ?? 0).toFixed(2)}`; }
function pct(n?: number) { return `${((n ?? 0) * 100).toFixed(2)}%`; }

const TH = "text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground";
const THR = `${TH} text-right`;

/* ── Google Ad Group Row (expandable into Ads & Keywords) ── */
function AdGroupRow({ ag, slug, campaignId, range }: { ag: AdGroup; slug: string; campaignId: string; range: { startDate: string; endDate: string } }) {
  const [expanded, setExpanded] = useState(false);
  const [subTab, setSubTab] = useState<"ads" | "keywords">("ads");
  const { data: adsData, isLoading: loadingAds } = useAds(slug, campaignId, expanded ? ag.id : null, range);
  const { data: kwData, isLoading: loadingKw } = useKeywords(slug, campaignId, expanded ? ag.id : null, range);

  return (
    <>
      <tr onClick={() => setExpanded(!expanded)} className="border-b border-sidebar-border bg-secondary/40 hover:bg-secondary cursor-pointer transition-colors">
        <td className="px-4 py-3 pl-10 text-foreground flex items-center gap-2">
          {expanded ? <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" /> : <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />}
          {ag.name}
        </td>
        <td className="px-4 py-3"><StatusBadge status={ag.status} /></td>
        <td className="px-4 py-3 text-right text-secondary-foreground tabular-nums">{fmt(ag.metrics?.impressions)}</td>
        <td className="px-4 py-3 text-right text-secondary-foreground tabular-nums">{fmt(ag.metrics?.clicks)}</td>
        <td className="px-4 py-3 text-right font-medium text-foreground tabular-nums">{currency(ag.metrics?.cost)}</td>
        <td className="px-4 py-3 text-right text-secondary-foreground tabular-nums">{ag.metrics?.conversions ?? 0}</td>
        <td className="px-4 py-3 text-right text-secondary-foreground tabular-nums">{pct(ag.metrics?.ctr)}</td>
        <td className="px-4 py-3 text-right text-secondary-foreground tabular-nums">{currency(ag.metrics?.cpc)}</td>
      </tr>

      {expanded && (
        <tr>
          <td colSpan={8} className="p-0">
            <div className="bg-muted/30 border-y border-sidebar-border">
              {/* Sub-tabs */}
              <div className="flex gap-1 px-12 pt-3 pb-2">
                <button onClick={() => setSubTab("ads")} className={`px-3 py-1 text-xs font-medium rounded ${subTab === "ads" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>Ads</button>
                <button onClick={() => setSubTab("keywords")} className={`px-3 py-1 text-xs font-medium rounded ${subTab === "keywords" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>Keywords</button>
              </div>

              {subTab === "ads" && (
                loadingAds ? <div className="flex items-center gap-2 px-12 py-4 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" /> Loading ads…</div> :
                (adsData?.ads?.length ?? 0) === 0 ? <p className="px-12 py-4 text-sm text-muted-foreground">No ads found</p> :
                <table className="w-full text-sm">
                  <thead><tr className="border-b border-sidebar-border">
                    <th className={`${TH} pl-16`}>Ad / Headlines</th>
                    <th className={TH}>Type</th>
                    <th className={TH}>Status</th>
                    <th className={THR}>Impr.</th>
                    <th className={THR}>Clicks</th>
                    <th className={THR}>CTR</th>
                    <th className={THR}>Cost</th>
                  </tr></thead>
                  <tbody>
                    {adsData!.ads.map((ad) => (
                      <tr key={ad.id} className="border-b border-sidebar-border/50 hover:bg-secondary/30">
                        <td className="px-4 py-2.5 pl-16 text-foreground max-w-xs truncate">{ad.headlines?.join(" | ") || ad.name || ad.id}</td>
                        <td className="px-4 py-2.5 text-muted-foreground">{ad.type}</td>
                        <td className="px-4 py-2.5"><StatusBadge status={ad.status} /></td>
                        <td className="px-4 py-2.5 text-right text-secondary-foreground tabular-nums">{fmt(ad.metrics?.impressions)}</td>
                        <td className="px-4 py-2.5 text-right text-secondary-foreground tabular-nums">{fmt(ad.metrics?.clicks)}</td>
                        <td className="px-4 py-2.5 text-right text-secondary-foreground tabular-nums">{pct(ad.metrics?.ctr)}</td>
                        <td className="px-4 py-2.5 text-right font-medium text-foreground tabular-nums">{currency(ad.metrics?.cost)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              {subTab === "keywords" && (
                loadingKw ? <div className="flex items-center gap-2 px-12 py-4 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" /> Loading keywords…</div> :
                (kwData?.keywords?.length ?? 0) === 0 ? <p className="px-12 py-4 text-sm text-muted-foreground">No keywords found</p> :
                <table className="w-full text-sm">
                  <thead><tr className="border-b border-sidebar-border">
                    <th className={`${TH} pl-16`}>Keyword</th>
                    <th className={TH}>Match</th>
                    <th className={TH}>Status</th>
                    <th className={THR}>Impr.</th>
                    <th className={THR}>Clicks</th>
                    <th className={THR}>CTR</th>
                    <th className={THR}>Cost</th>
                    <th className={THR}>QS</th>
                  </tr></thead>
                  <tbody>
                    {kwData!.keywords.map((kw) => (
                      <tr key={kw.id} className="border-b border-sidebar-border/50 hover:bg-secondary/30">
                        <td className="px-4 py-2.5 pl-16 text-foreground">{kw.text}</td>
                        <td className="px-4 py-2.5 text-muted-foreground text-xs uppercase">{kw.matchType}</td>
                        <td className="px-4 py-2.5"><StatusBadge status={kw.status} /></td>
                        <td className="px-4 py-2.5 text-right text-secondary-foreground tabular-nums">{fmt(kw.metrics?.impressions)}</td>
                        <td className="px-4 py-2.5 text-right text-secondary-foreground tabular-nums">{fmt(kw.metrics?.clicks)}</td>
                        <td className="px-4 py-2.5 text-right text-secondary-foreground tabular-nums">{pct(kw.metrics?.ctr)}</td>
                        <td className="px-4 py-2.5 text-right font-medium text-foreground tabular-nums">{currency(kw.metrics?.cost)}</td>
                        <td className="px-4 py-2.5 text-right text-secondary-foreground tabular-nums">{kw.metrics?.qualityScore ?? "–"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </td>
        </tr>
      )}
    </>
  );
}

/* ── Google Campaign Row (expandable into Ad Groups) ── */
function GoogleCampaignRow({ c, slug, range }: { c: GoogleCampaign; slug: string; range: { startDate: string; endDate: string } }) {
  const [expanded, setExpanded] = useState(false);
  const { data, isLoading } = useAdGroups(slug, expanded ? c.id : null, range);

  return (
    <>
      <tr onClick={() => setExpanded(!expanded)} className="border-b border-sidebar-border hover:bg-secondary cursor-pointer transition-colors">
        <td className="px-4 py-3.5 font-medium text-foreground flex items-center gap-2">
          {expanded ? <ChevronDown className="h-4 w-4 text-muted-foreground" /> : <ChevronRight className="h-4 w-4 text-muted-foreground" />}
          {c.name}
        </td>
        <td className="px-4 py-3.5"><StatusBadge status={c.status} /></td>
        <td className="px-4 py-3.5 text-right text-secondary-foreground tabular-nums">{fmt(c.metrics?.impressions)}</td>
        <td className="px-4 py-3.5 text-right text-secondary-foreground tabular-nums">{fmt(c.metrics?.clicks)}</td>
        <td className="px-4 py-3.5 text-right font-medium text-foreground tabular-nums">{currency(c.metrics?.cost)}</td>
        <td className="px-4 py-3.5 text-right text-secondary-foreground tabular-nums">{c.metrics?.conversions ?? 0}</td>
        <td className="px-4 py-3.5 text-right text-secondary-foreground tabular-nums">{pct(c.metrics?.ctr)}</td>
        <td className="px-4 py-3.5 text-right text-secondary-foreground tabular-nums">{currency(c.metrics?.cpc)}</td>
      </tr>

      {expanded && (
        <tr>
          <td colSpan={8} className="p-0">
            {isLoading ? (
              <div className="flex items-center gap-2 px-8 py-4 text-sm text-muted-foreground bg-secondary/30"><Loader2 className="h-4 w-4 animate-spin" /> Loading ad groups…</div>
            ) : (data?.adGroups?.length ?? 0) === 0 ? (
              <div className="px-8 py-4 text-sm text-muted-foreground bg-secondary/30">No ad groups found</div>
            ) : (
              <table className="w-full text-sm">
                <tbody>
                  {data!.adGroups.map((ag) => (
                    <AdGroupRow key={ag.id} ag={ag} slug={slug} campaignId={c.id} range={range} />
                  ))}
                </tbody>
              </table>
            )}
          </td>
        </tr>
      )}
    </>
  );
}

/* ── LinkedIn Campaign Row (expandable into Creatives) ── */
function LinkedInCampaignRow({ c, slug }: { c: LinkedInCampaign; slug: string }) {
  const [expanded, setExpanded] = useState(false);
  const { data, isLoading } = useLinkedInCreatives(slug, expanded ? c.id : null);

  return (
    <>
      <tr onClick={() => setExpanded(!expanded)} className="border-b border-sidebar-border hover:bg-secondary cursor-pointer transition-colors">
        <td className="px-4 py-3.5 font-medium text-foreground flex items-center gap-2">
          {expanded ? <ChevronDown className="h-4 w-4 text-muted-foreground" /> : <ChevronRight className="h-4 w-4 text-muted-foreground" />}
          {c.name}
        </td>
        <td className="px-4 py-3.5"><StatusBadge status={c.status} /></td>
        <td className="px-4 py-3.5 text-right text-secondary-foreground tabular-nums">{fmt(c.metrics?.impressions)}</td>
        <td className="px-4 py-3.5 text-right text-secondary-foreground tabular-nums">{fmt(c.metrics?.clicks)}</td>
        <td className="px-4 py-3.5 text-right font-medium text-foreground tabular-nums">{currency(c.metrics?.costInUsd)}</td>
      </tr>

      {expanded && (
        <tr>
          <td colSpan={5} className="p-0">
            {isLoading ? (
              <div className="flex items-center gap-2 px-8 py-4 text-sm text-muted-foreground bg-secondary/30"><Loader2 className="h-4 w-4 animate-spin" /> Loading creatives…</div>
            ) : (data?.creatives?.length ?? 0) === 0 ? (
              <div className="px-8 py-4 text-sm text-muted-foreground bg-secondary/30">No creatives found</div>
            ) : (
              <div className="bg-secondary/30 divide-y divide-sidebar-border">
                {data!.creatives.map((cr) => (
                  <div key={cr.id} className="px-10 py-3">
                    <p className="text-xs text-muted-foreground mb-1">Creative {cr.id}</p>
                    <p className="text-sm text-foreground">{cr.content || JSON.stringify(cr, null, 2)}</p>
                  </div>
                ))}
              </div>
            )}
          </td>
        </tr>
      )}
    </>
  );
}

/* ── Main Campaigns Page ── */
export default function Campaigns() {
  const { selectedClient } = useClient();
  const { preset, range, selectPreset, setCustomRange } = useDateRange("last30");
  const { data, isLoading, error } = useCampaigns(selectedClient.slug, range);
  const [tab, setTab] = useState<"google" | "linkedin">("google");

  if (error) {
    return (
      <div className="text-center py-20">
        <BarChart3 className="h-10 w-10 mx-auto mb-3 text-muted-foreground" />
        <p className="text-sm text-muted-foreground">Failed to load campaigns.</p>
      </div>
    );
  }

  const googleCampaigns = data?.google?.campaigns ?? [];
  const linkedinCampaigns = data?.linkedin?.campaigns ?? [];

  return (
    <div className="space-y-6">
      {/* Top bar: tabs + date picker */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex gap-1 bg-secondary rounded-lg p-1">
          <button onClick={() => setTab("google")} className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${tab === "google" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}>
            Google Ads ({googleCampaigns.length})
          </button>
          <button onClick={() => setTab("linkedin")} className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${tab === "linkedin" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}>
            LinkedIn Ads ({linkedinCampaigns.length})
          </button>
        </div>
        <DateRangePicker preset={preset} range={range} onPresetChange={selectPreset} onCustomRange={setCustomRange} />
      </div>

      {isLoading ? (
        <Skeleton className="h-96 w-full bg-card" />
      ) : (
        <>
          {/* Google Tab */}
          {tab === "google" && (
            <div className="bg-card rounded-xl border border-border shadow-[0_1px_3px_rgba(0,0,0,0.3)] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className={TH}>Campaign</th>
                      <th className={TH}>Status</th>
                      <th className={THR}>Impressions</th>
                      <th className={THR}>Clicks</th>
                      <th className={THR}>Cost</th>
                      <th className={THR}>Conv.</th>
                      <th className={THR}>CTR</th>
                      <th className={THR}>CPC</th>
                    </tr>
                  </thead>
                  <tbody>
                    {googleCampaigns.length === 0 ? (
                      <tr><td colSpan={8} className="px-4 py-12 text-center text-muted-foreground">No Google campaigns found</td></tr>
                    ) : (
                      googleCampaigns.map((c) => (
                        <GoogleCampaignRow key={c.id} c={c} slug={selectedClient.slug} range={range} />
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* LinkedIn Tab */}
          {tab === "linkedin" && (
            <div className="bg-card rounded-xl border border-border shadow-[0_1px_3px_rgba(0,0,0,0.3)] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className={TH}>Campaign</th>
                      <th className={TH}>Status</th>
                      <th className={THR}>Impressions</th>
                      <th className={THR}>Clicks</th>
                      <th className={THR}>Cost (USD)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {linkedinCampaigns.length === 0 ? (
                      <tr><td colSpan={5} className="px-4 py-12 text-center text-muted-foreground">No LinkedIn campaigns found</td></tr>
                    ) : (
                      linkedinCampaigns.map((c) => (
                        <LinkedInCampaignRow key={c.id} c={c} slug={selectedClient.slug} />
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
