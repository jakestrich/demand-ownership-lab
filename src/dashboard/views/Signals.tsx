import { useState } from "react";
import { useClient } from "@/contexts/ClientContext";
import { useSignals, useRefreshSignals, type Signal } from "../hooks/useSignals";
import { Skeleton } from "@/components/ui/skeleton";
import { ExternalLink, Radio, RefreshCw, Loader2 } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { toast } from "sonner";

const SOURCES = ["all", "clinicaltrials", "pubmed", "fda", "google_news", "nih_reporter"];

const SOURCE_COLORS: Record<string, string> = {
  clinicaltrials: "bg-purple-500/15 text-purple-400",
  pubmed: "bg-green-500/15 text-green-400",
  fda: "bg-blue-500/15 text-blue-400",
  google_news: "bg-orange-500/15 text-orange-400",
  nih_reporter: "bg-teal-500/15 text-teal-400",
};

function RelevanceBadge({ score }: { score: number }) {
  const color = score > 80 ? "bg-green-500/15 text-green-400" : score >= 50 ? "bg-yellow-500/15 text-yellow-400" : "bg-muted text-muted-foreground";
  return <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold ${color}`}>{score}</span>;
}

function SignalCard({ signal }: { signal: Signal }) {
  return (
    <div className="bg-card rounded-xl border border-border shadow-[0_1px_3px_rgba(0,0,0,0.3)] p-4 hover:border-primary/30 transition-colors">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className={`text-[11px] font-semibold uppercase px-2.5 py-1 rounded-full ${SOURCE_COLORS[signal.source] || "bg-muted text-muted-foreground"}`}>
              {signal.source}
            </span>
            <span className="text-[11px] text-muted-foreground">
              {formatDistanceToNow(new Date(signal.published_at), { addSuffix: true })}
            </span>
          </div>
          <h3 className="text-sm font-medium text-foreground mb-1">{signal.title}</h3>
          <p className="text-xs text-muted-foreground line-clamp-2">{signal.summary}</p>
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

export default function Signals() {
  const { selectedClient } = useClient();
  const [source, setSource] = useState("all");
  const { data, isLoading, error } = useSignals(selectedClient.slug, source);
  const refresh = useRefreshSignals(selectedClient.slug);

  const handleRefresh = () => {
    refresh.mutate(undefined, {
      onSuccess: (res) => toast.success(`Fetched ${res.total_fetched} signals (${res.new_inserted} new)`),
      onError: () => toast.error("Failed to refresh signals"),
    });
  };

  if (isLoading) {
    return <div className="space-y-4">{Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-24 w-full bg-card" />)}</div>;
  }

  if (error) {
    return (
      <div className="text-center py-20">
        <Radio className="h-10 w-10 mx-auto mb-3 text-muted-foreground" />
        <p className="text-sm text-muted-foreground">Failed to load signals.</p>
      </div>
    );
  }

  const signals = data?.signals ?? [];

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex gap-1 flex-wrap">
          {SOURCES.map((s) => (
            <button
              key={s}
              onClick={() => setSource(s)}
              className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors border ${
                source === s
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-transparent text-muted-foreground border-border hover:text-foreground hover:border-muted-foreground"
              }`}
            >
              {s === "all" ? "All" : s.replace(/_/g, " ")}
            </button>
          ))}
        </div>
        <button
          onClick={handleRefresh}
          disabled={refresh.isPending}
          className="ml-auto flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-primary text-primary hover:bg-primary hover:text-primary-foreground disabled:opacity-50 transition-colors"
        >
          {refresh.isPending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <RefreshCw className="h-3.5 w-3.5" />}
          Refresh Signals
        </button>
      </div>

      {/* Count */}
      <p className="text-xs text-muted-foreground">{data?.count ?? 0} signals</p>

      {/* Feed */}
      <div className="space-y-3">
        {signals.length === 0 ? (
          <div className="text-center py-16">
            <Radio className="h-10 w-10 mx-auto mb-3 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">No signals found. Click Refresh to fetch new signals.</p>
          </div>
        ) : (
          signals.map((s) => <SignalCard key={s.id} signal={s} />)
        )}
      </div>
    </div>
  );
}
