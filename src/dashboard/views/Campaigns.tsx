import { useState } from "react";
import { useClient } from "@/contexts/ClientContext";
import { useCampaigns, type GoogleCampaign, type LinkedInCampaign } from "../hooks/useCampaigns";
import { Skeleton } from "@/components/ui/skeleton";
import { BarChart3 } from "lucide-react";

function StatusBadge({ status }: { status: string }) {
  const s = status.toUpperCase();
  let classes = "";
  if (s === "ENABLED" || s === "ACTIVE") {
    classes = "bg-[hsla(142,71%,45%,0.15)] text-[hsl(142,71%,45%)]";
  } else if (s === "PAUSED") {
    classes = "bg-[hsla(0,0%,50%,0.15)] text-[hsl(0,0%,60%)]";
  } else if (s === "DRAFT") {
    classes = "bg-[hsla(24,10%,55%,0.15)] text-muted-foreground";
  } else if (s === "REMOVED" || s === "ARCHIVED") {
    classes = "bg-[hsla(0,72%,51%,0.15)] text-destructive";
  } else {
    classes = "bg-[hsla(24,10%,55%,0.15)] text-muted-foreground";
  }
  return (
    <span className={`inline-flex items-center text-[11px] font-semibold uppercase px-2.5 py-1 rounded-full ${classes}`}>
      {s}
    </span>
  );
}

function fmt(n?: number) {
  const v = n ?? 0;
  return v >= 1000 ? `${(v / 1000).toFixed(1)}K` : v.toLocaleString();
}

function currency(n?: number) {
  return `$${(n ?? 0).toFixed(2)}`;
}

export default function Campaigns() {
  const { selectedClient } = useClient();
  const { data, isLoading, error } = useCampaigns(selectedClient.slug);
  const [tab, setTab] = useState<"google" | "linkedin">("google");

  if (isLoading) {
    return <div className="space-y-4"><Skeleton className="h-10 w-64 bg-card" /><Skeleton className="h-96 w-full bg-card" /></div>;
  }

  if (error) {
    return (
      <div className="text-center py-20">
        <BarChart3 className="h-10 w-10 mx-auto mb-3 text-muted-foreground" />
        <p className="text-sm text-muted-foreground">Failed to load campaigns. Check that the API is connected.</p>
      </div>
    );
  }

  const googleCampaigns = data?.google?.campaigns ?? [];
  const linkedinCampaigns = data?.linkedin?.campaigns ?? [];

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex gap-1 bg-secondary rounded-lg p-1 w-fit">
        <button
          onClick={() => setTab("google")}
          className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${tab === "google" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
        >
          Google Ads ({googleCampaigns.length})
        </button>
        <button
          onClick={() => setTab("linkedin")}
          className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${tab === "linkedin" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
        >
          LinkedIn Ads ({linkedinCampaigns.length})
        </button>
      </div>

      {/* Google Tab */}
      {tab === "google" && (
        <div className="bg-card rounded-xl border border-border shadow-[0_1px_3px_rgba(0,0,0,0.3)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Campaign</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Impressions</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Clicks</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Cost</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Conv.</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">CTR</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">CPC</th>
                </tr>
              </thead>
              <tbody>
                {googleCampaigns.length === 0 ? (
                  <tr><td colSpan={8} className="px-4 py-12 text-center text-muted-foreground">No Google campaigns found</td></tr>
                ) : (
                  googleCampaigns.map((c) => (
                    <tr key={c.id} className="border-b border-sidebar-border hover:bg-secondary transition-colors">
                      <td className="px-4 py-3.5 font-medium text-foreground">{c.name}</td>
                      <td className="px-4 py-3.5"><StatusBadge status={c.status} /></td>
                      <td className="px-4 py-3.5 text-right text-secondary-foreground tabular-nums">{fmt(c.metrics.impressions)}</td>
                      <td className="px-4 py-3.5 text-right text-secondary-foreground tabular-nums">{fmt(c.metrics.clicks)}</td>
                      <td className="px-4 py-3.5 text-right font-medium text-foreground tabular-nums">{currency(c.metrics.cost)}</td>
                      <td className="px-4 py-3.5 text-right text-secondary-foreground tabular-nums">{c.metrics.conversions}</td>
                      <td className="px-4 py-3.5 text-right text-secondary-foreground tabular-nums">{((c.metrics.ctr ?? 0) * 100).toFixed(2)}%</td>
                      <td className="px-4 py-3.5 text-right text-secondary-foreground tabular-nums">{currency(c.metrics.cpc)}</td>
                    </tr>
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
                  <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Campaign</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Impressions</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Clicks</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Cost (USD)</th>
                </tr>
              </thead>
              <tbody>
                {linkedinCampaigns.length === 0 ? (
                  <tr><td colSpan={5} className="px-4 py-12 text-center text-muted-foreground">No LinkedIn campaigns found</td></tr>
                ) : (
                  linkedinCampaigns.map((c) => (
                    <tr key={c.id} className="border-b border-sidebar-border hover:bg-secondary transition-colors">
                      <td className="px-4 py-3.5 font-medium text-foreground">{c.name}</td>
                      <td className="px-4 py-3.5"><StatusBadge status={c.status} /></td>
                      <td className="px-4 py-3.5 text-right text-secondary-foreground tabular-nums">{fmt(c.metrics.impressions)}</td>
                      <td className="px-4 py-3.5 text-right text-secondary-foreground tabular-nums">{fmt(c.metrics.clicks)}</td>
                      <td className="px-4 py-3.5 text-right font-medium text-foreground tabular-nums">{currency(c.metrics.costInUsd)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
