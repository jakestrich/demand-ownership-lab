import { useState, useMemo } from "react";
import { useClient } from "@/contexts/ClientContext";
import { useSignals, useRefreshSignals, type Signal } from "../hooks/useSignals";
import { ErrorCard } from "../components/ErrorCard";
import { SkeletonSignalCards, SkeletonShimmer } from "../components/SkeletonShimmer";
import { ExternalLink, Radio, RefreshCw, Loader2, ChevronUp, ChevronDown } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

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

function getSourceColor(source: string) {
  const key = source.toLowerCase().replace(/\s+/g, "_");
  return SOURCE_COLORS[key] || { bg: "rgba(151,139,130,.15)", text: "#978B82" };
}

function SourceBadge({ source, count }: { source: string; count?: number }) {
  const c = getSourceColor(source);
  return (
    <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase px-2.5 py-1 rounded-full whitespace-nowrap" style={{ backgroundColor: c.bg, color: c.text }}>
      {source}{count !== undefined && <span className="opacity-70">{count}</span>}
    </span>
  );
}

function RelevanceBadge({ score }: { score: number }) {
  const color = score > 80 ? "bg-[rgba(74,222,128,.12)] text-[#4ade80]" : score >= 50 ? "bg-[rgba(245,158,11,.15)] text-[#F59E0B]" : "bg-muted text-muted-foreground";
  return <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold ${color}`}>{score}</span>;
}

function SignalCard({ signal }: { signal: Signal }) {
  return (
    <div className="bg-card rounded-xl border border-border p-4 hover:border-[hsla(43,100%,57%,0.25)] transition-colors">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <SourceBadge source={signal.source} />
            <span className="text-[11px] text-muted-foreground">{formatDistanceToNow(new Date(signal.published_at), { addSuffix: true })}</span>
          </div>
          <a href={signal.url} target="_blank" rel="noopener noreferrer" className="text-[13px] font-medium text-foreground hover:text-[hsl(var(--gold))] transition-colors line-clamp-1">{signal.title}</a>
          <p className="text-xs text-muted-foreground line-clamp-2 mt-1">{signal.summary}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <RelevanceBadge score={signal.relevance_score} />
          {signal.url && (
            <a href={signal.url} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

type SortOption = "newest" | "oldest" | "relevant";
const SORT_LABELS: Record<SortOption, string> = { newest: "Newest First", oldest: "Oldest First", relevant: "Most Relevant" };

export default function Signals() {
  const { selectedClient } = useClient();
  const [source, setSource] = useState("all");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [visibleCount, setVisibleCount] = useState(50);
  const { data, isLoading, error, refetch } = useSignals(selectedClient.slug, source);
  const refresh = useRefreshSignals(selectedClient.slug);

  const signals = data?.signals ?? [];
  const totalCount = data?.count ?? 0;

  const sourceCounts = useMemo(() => {
    const map: Record<string, number> = {};
    (data?.signals ?? []).forEach(s => { map[s.source] = (map[s.source] || 0) + 1; });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [data]);

  const allSources = useMemo(() => ["all", ...sourceCounts.map(([s]) => s)], [sourceCounts]);

  const sortedSignals = useMemo(() => {
    const arr = [...signals];
    switch (sortBy) {
      case "newest": return arr.sort((a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime());
      case "oldest": return arr.sort((a, b) => new Date(a.published_at).getTime() - new Date(b.published_at).getTime());
      case "relevant": return arr.sort((a, b) => (b.relevance_score ?? 0) - (a.relevance_score ?? 0));
      default: return arr;
    }
  }, [signals, sortBy]);

  const lastRefreshed = useMemo(() => {
    if (!signals.length) return null;
    const latest = signals.reduce((max, s) => {
      const t = new Date(s.fetched_at).getTime();
      return t > max ? t : max;
    }, 0);
    return latest ? new Date(latest) : null;
  }, [signals]);

  const handleRefresh = () => {
    refresh.mutate(undefined, {
      onSuccess: (res) => toast.success(`Fetched ${res.total_fetched} signals (${res.new_inserted} new)`),
      onError: () => toast.error("Failed to refresh signals"),
    });
  };

  const visibleSignals = sortedSignals.slice(0, visibleCount);

  return (
    <div className="space-y-6">
      {/* Summary bar */}
      {!isLoading && !error && (
        <div>
          <p className="text-[16px] font-semibold text-foreground mb-2">{totalCount} signals across {sourceCounts.length} sources</p>
          <div className="flex flex-wrap gap-1.5">
            {sourceCounts.map(([src, cnt]) => (
              <SourceBadge key={src} source={src} count={cnt} />
            ))}
          </div>
          {lastRefreshed && (
            <p className="text-[11px] text-muted-foreground mt-2">Last refreshed: {formatDistanceToNow(lastRefreshed, { addSuffix: true })}</p>
          )}
        </div>
      )}

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex gap-1 flex-wrap">
          {allSources.map((s) => (
            <button
              key={s}
              onClick={() => { setSource(s); setVisibleCount(50); }}
              className={cn(
                "px-3 py-1.5 text-xs font-medium rounded-full transition-colors border min-h-[44px] sm:min-h-0",
                source === s
                  ? "border-[hsl(var(--gold))] text-[hsl(var(--gold))] bg-[hsla(43,100%,57%,0.1)]"
                  : "bg-transparent text-muted-foreground border-border hover:text-foreground hover:border-muted-foreground"
              )}
            >
              {s === "all" ? "All" : s.replace(/_/g, " ")}
            </button>
          ))}
        </div>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortOption)}
          className="px-3 py-1.5 text-xs font-medium rounded-lg border border-border bg-muted text-foreground focus:border-[hsl(var(--gold))] focus:outline-none transition-colors min-h-[44px] sm:min-h-0"
        >
          {(Object.keys(SORT_LABELS) as SortOption[]).map((k) => (
            <option key={k} value={k}>{SORT_LABELS[k]}</option>
          ))}
        </select>
        <button
          onClick={handleRefresh}
          disabled={refresh.isPending}
          className="ml-auto flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-[hsla(43,100%,57%,0.35)] text-[hsl(var(--gold))] hover:bg-[hsla(43,100%,57%,0.1)] disabled:opacity-50 transition-colors min-h-[44px] sm:min-h-0"
        >
          {refresh.isPending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <RefreshCw className="h-3.5 w-3.5" />}
          {refresh.isPending ? "Fetching from FDA, PubMed, NIH..." : "Refresh Signals"}
        </button>
      </div>

      {isLoading && <SkeletonSignalCards />}
      {error && <ErrorCard message="Failed to load signals." onRetry={() => refetch()} />}

      {!isLoading && !error && (
        <div className="space-y-3">
          {visibleSignals.length === 0 ? (
            <div className="text-center py-16 bg-card rounded-xl border border-border p-8">
              <Radio className="h-10 w-10 mx-auto mb-3 text-muted-foreground" />
              <p className="text-[13px] text-muted-foreground">No signals found. Click Refresh Signals to fetch from FDA, PubMed, and other sources.</p>
            </div>
          ) : (
            <>
              {visibleSignals.map((s) => <SignalCard key={s.id} signal={s} />)}
              {visibleCount < sortedSignals.length && (
                <button
                  onClick={() => setVisibleCount(v => v + 50)}
                  className="w-full py-3 text-[13px] font-medium text-[hsl(var(--gold))] hover:bg-[hsla(43,100%,57%,0.05)] rounded-xl border border-border transition-colors"
                >
                  Load More ({sortedSignals.length - visibleCount} remaining)
                </button>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
