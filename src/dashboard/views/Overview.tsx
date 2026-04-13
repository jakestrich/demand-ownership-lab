import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useClient } from "@/contexts/ClientContext";
import { useCampaigns } from "../hooks/useCampaigns";
import { useSignals, useRefreshSignals } from "../hooks/useSignals";
import { useDateRange } from "../hooks/useDateRange";
import { DateRangePicker } from "../components/DateRangePicker";
import { ErrorCard } from "../components/ErrorCard";
import { SkeletonKPICards, SkeletonShimmer } from "../components/SkeletonShimmer";
import { TrendingUp, TrendingDown, Minus, Radio, RefreshCw, Loader2, ExternalLink } from "lucide-react";
import { AskPanel } from "../components/AskPanel";
import { formatDistanceToNow, subDays, differenceInDays, format } from "date-fns";
import { toast } from "sonner";

/* ── helpers ── */
function computePriorRange(start: Date, end: Date) {
  const days = differenceInDays(end, start);
  const priorEnd = subDays(start, 1);
  const priorStart = subDays(priorEnd, days);
  return { start: priorStart, end: priorEnd };
}

function trendPct(current: number, prior: number): { pct: number; dir: "up" | "down" | "flat" } {
  if (prior === 0) return { pct: 0, dir: "flat" };
  const p = ((current - prior) / prior) * 100;
  if (Math.abs(p) < 1) return { pct: 0, dir: "flat" };
  return { pct: Math.round(p), dir: p > 0 ? "up" : "down" };
}

function TrendIndicator({ current, prior }: { current: number; prior: number | undefined }) {
  if (prior === undefined) {
    return <span className="text-[13px] text-muted-foreground">vs prior period</span>;
  }
  const { pct, dir } = trendPct(current, prior);
  const Icon = dir === "up" ? TrendingUp : dir === "down" ? TrendingDown : Minus;
  const color = dir === "up" ? "text-[#4ade80]" : dir === "down" ? "text-[#EF4444]" : "text-[#6B7280]";
  return (
    <span className={`flex items-center gap-1 text-[13px] ${color}`}>
      <Icon className="h-3.5 w-3.5" />
      {dir === "flat" ? "0%" : `${dir === "up" ? "+" : ""}${pct}%`}
      <span className="text-muted-foreground ml-1">vs prior period</span>
    </span>
  );
}

const SOURCE_COLORS: Record<string, { bg: string; text: string }> = {
  openfda: { bg: "rgba(224,92,92,.15)", text: "#e05c5c" },
  clinicaltrials: { bg: "rgba(74,222,128,.12)", text: "#4ade80" },
  pubmed: { bg: "rgba(72,120,220,.15)", text: "#7eaaff" },
  nih_reporter: { bg: "rgba(168,108,220,.15)", text: "#b87fff" },
  sec_edgar: { bg: "rgba(220,160,60,.15)", text: "#dca03c" },
  google_news: { bg: "rgba(100,180,100,.15)", text: "#64b464" },
  fda_warning_letters: { bg: "rgba(224,92,92,.15)", text: "#e05c5c" },
  hiring: { bg: "rgba(72,120,220,.15)", text: "#7eaaff" },
  funding: { bg: "rgba(220,160,60,.15)", text: "#dca03c" },
};

function SourceBadge({ source }: { source: string }) {
  const key = source.toLowerCase().replace(/\s+/g, "_");
  const c = SOURCE_COLORS[key] || { bg: "rgba(151,139,130,.15)", text: "#978B82" };
  return (
    <span className="inline-flex text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full whitespace-nowrap" style={{ backgroundColor: c.bg, color: c.text }}>
      {source}
    </span>
  );
}

/* ── KPI Card ── */
function KPICard({ label, value, trend, secondaryLine }: {
  label: string; value: string;
  trend: { current: number; prior: number | undefined };
  secondaryLine: string;
}) {
  return (
    <div className="bg-card rounded-xl border border-border p-6 hover:border-[hsla(43,100%,57%,0.25)] transition-colors">
      <p className="text-[11px] font-semibold uppercase tracking-[0.07em] text-muted-foreground mb-2">{label}</p>
      <p className="text-[28px] font-bold text-foreground tabular-nums leading-tight">{value}</p>
      <div className="mt-1">
        <TrendIndicator current={trend.current} prior={trend.prior} />
      </div>
      <p className="text-[13px] text-muted-foreground mt-2">{secondaryLine}</p>
    </div>
  );
}

export default function Overview() {
  const { selectedClient } = useClient();
  const dateRange = useDateRange();
  const { data: campaigns, isLoading: loadingCampaigns, error: errorCampaigns, refetch: refetchCampaigns } = useCampaigns(selectedClient.slug, dateRange.startStr, dateRange.endStr);

  // Prior period
  const prior = useMemo(() => computePriorRange(dateRange.startDate, dateRange.endDate), [dateRange.startDate, dateRange.endDate]);
  const priorStartStr = format(prior.start, "yyyy-MM-dd");
  const priorEndStr = format(prior.end, "yyyy-MM-dd");
  const { data: priorCampaigns } = useCampaigns(selectedClient.slug, priorStartStr, priorEndStr);

  const { data: signalsData, isLoading: loadingSignals, error: errorSignals, refetch: refetchSignals } = useSignals(selectedClient.slug);
  const refresh = useRefreshSignals(selectedClient.slug);

  const isLoading = loadingCampaigns || loadingSignals;

  // Current period aggregation
  const googleC = campaigns?.google?.campaigns ?? [];
  const linkedinC = campaigns?.linkedin?.campaigns ?? [];
  const totalSpend = googleC.reduce((s, c) => s + (c.metrics?.cost ?? 0), 0) + linkedinC.reduce((s, c) => s + (c.metrics?.costInUsd ?? 0), 0);
  const totalClicks = googleC.reduce((s, c) => s + (c.metrics?.clicks ?? 0), 0) + linkedinC.reduce((s, c) => s + (c.metrics?.clicks ?? 0), 0);
  const totalImpressions = googleC.reduce((s, c) => s + (c.metrics?.impressions ?? 0), 0) + linkedinC.reduce((s, c) => s + (c.metrics?.impressions ?? 0), 0);
  const totalConversions = googleC.reduce((s, c) => s + (c.metrics?.conversions ?? 0), 0);
  const totalCampaigns = googleC.length + linkedinC.length;

  // Prior period aggregation
  const pGoogleC = priorCampaigns?.google?.campaigns ?? [];
  const pLinkedinC = priorCampaigns?.linkedin?.campaigns ?? [];
  const hasPrior = !!priorCampaigns;
  const priorSpend = hasPrior ? pGoogleC.reduce((s, c) => s + (c.metrics?.cost ?? 0), 0) + pLinkedinC.reduce((s, c) => s + (c.metrics?.costInUsd ?? 0), 0) : undefined;
  const priorClicks = hasPrior ? pGoogleC.reduce((s, c) => s + (c.metrics?.clicks ?? 0), 0) + pLinkedinC.reduce((s, c) => s + (c.metrics?.clicks ?? 0), 0) : undefined;
  const priorImpressions = hasPrior ? pGoogleC.reduce((s, c) => s + (c.metrics?.impressions ?? 0), 0) + pLinkedinC.reduce((s, c) => s + (c.metrics?.impressions ?? 0), 0) : undefined;

  const signals = signalsData?.signals ?? [];
  const signalCount = signalsData?.count ?? 0;

  const handleRefresh = () => {
    refresh.mutate(undefined, {
      onSuccess: (res) => toast.success(`Fetched ${res.total_fetched} signals (${res.new_inserted} new)`),
      onError: () => toast.error("Failed to refresh signals"),
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <DateRangePicker preset={dateRange.preset} startDate={dateRange.startDate} endDate={dateRange.endDate} label={dateRange.label} onPreset={dateRange.setPreset} onCustomRange={dateRange.setCustomRange} />
      </div>

      {/* Ask Panel */}
      <AskPanel />

      {isLoading ? <SkeletonKPICards /> : errorCampaigns ? (
        <ErrorCard message="Failed to load campaign data." onRetry={() => refetchCampaigns()} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[14px]">
          <KPICard label="Total Spend" value={`$${totalSpend.toFixed(2)}`} trend={{ current: totalSpend, prior: priorSpend }} secondaryLine={`${totalImpressions.toLocaleString()} impressions · ${totalClicks.toLocaleString()} clicks · ${totalConversions} conversions`} />
          <KPICard label="Clicks" value={totalClicks.toLocaleString()} trend={{ current: totalClicks, prior: priorClicks }} secondaryLine={`Across ${totalCampaigns} campaigns`} />
          <KPICard label="Impressions" value={totalImpressions.toLocaleString()} trend={{ current: totalImpressions, prior: priorImpressions }} secondaryLine={`Google: ${googleC.length} · LinkedIn: ${linkedinC.length}`} />
          <KPICard label="Active Signals" value={signalCount.toString()} trend={{ current: signalCount, prior: undefined }} secondaryLine={`Across ${new Set(signals.map(s => s.source)).size} sources`} />
        </div>
      )}

      {/* Two-column: Recent Signals + Quick Status */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-[14px]">
        {/* Left: Recent Signals (60%) */}
        <div className="lg:col-span-3 bg-card rounded-xl border border-border p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[16px] font-semibold text-foreground">Recent Signals</h3>
            <Link to="/signals" className="text-[13px] text-[hsl(var(--gold))] hover:underline">View All →</Link>
          </div>
          {errorSignals ? (
            <ErrorCard message="Failed to load signals." onRetry={() => refetchSignals()} />
          ) : loadingSignals ? (
            <div className="space-y-2">{Array.from({ length: 5 }).map((_, i) => <SkeletonShimmer key={i} className="h-8 w-full" />)}</div>
          ) : signals.length === 0 ? (
            <div className="text-center py-8">
              <Radio className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
              <p className="text-[13px] text-muted-foreground">No signals yet. Click Refresh Signals to fetch from FDA, PubMed, and other sources.</p>
            </div>
          ) : (
            <div className="space-y-1">
              {signals.slice(0, 10).map((s) => (
                <div key={s.id} className="flex items-center gap-2 py-1.5 group">
                  <SourceBadge source={s.source} />
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="flex-1 text-[13px] text-foreground truncate group-hover:text-[hsl(var(--gold))] transition-colors">
                    {s.title}
                  </a>
                  <span className="text-[11px] text-muted-foreground shrink-0">
                    {formatDistanceToNow(new Date(s.published_at), { addSuffix: true })}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right: Quick Status (40%) */}
        <div className="lg:col-span-2 bg-card rounded-xl border border-border p-5 space-y-4">
          <h3 className="text-[16px] font-semibold text-foreground">Quick Status</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between text-[13px]">
              <span className="text-muted-foreground">Active Campaigns</span>
              <span className="text-foreground font-medium">{totalCampaigns}</span>
            </div>
            <div className="flex items-center justify-between text-[13px]">
              <span className="text-muted-foreground">Signal Sources</span>
              <span className="text-foreground font-medium">{new Set(signals.map(s => s.source)).size}</span>
            </div>
          </div>
          <button
            onClick={handleRefresh}
            disabled={refresh.isPending}
            className="w-full flex items-center justify-center gap-1.5 h-9 text-xs font-semibold rounded-lg border border-[hsla(43,100%,57%,0.35)] text-[hsl(var(--gold))] hover:bg-[hsla(43,100%,57%,0.1)] disabled:opacity-50 transition-colors"
          >
            {refresh.isPending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <RefreshCw className="h-3.5 w-3.5" />}
            Refresh Signals
          </button>
        </div>
      </div>
    </div>
  );
}
