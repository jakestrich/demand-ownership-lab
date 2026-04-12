import { useState } from "react";
import { useClient } from "@/contexts/ClientContext";
import { useSignals, useRefreshSignals, type Signal } from "../hooks/useSignals";
import { Skeleton } from "@/components/ui/skeleton";
import { ExternalLink, Radio, RefreshCw, Loader2 } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { toast } from "sonner";

const SOURCES = ["all", "clinicaltrials", "pubmed", "fda", "google_news", "nih_reporter"];

const SOURCE_COLORS: Record<string, string> = {
  clinicaltrials: "bg-purple-100 text-purple-700",
  pubmed: "bg-green-100 text-green-700",
  fda: "bg-blue-100 text-blue-700",
  google_news: "bg-orange-100 text-orange-700",
  nih_reporter: "bg-teal-100 text-teal-700",
};

function RelevanceBadge({ score }: { score: number }) {
  const color = score > 80 ? "bg-green-100 text-green-700" : score >= 50 ? "bg-yellow-100 text-yellow-700" : "bg-gray-100 text-gray-500";
  return <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold ${color}`}>{score}</span>;
}

function SignalCard({ signal }: { signal: Signal }) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4 hover:border-[#FFC425]/50 transition-colors">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${SOURCE_COLORS[signal.source] || "bg-gray-100 text-gray-500"}`}>
              {signal.source}
            </span>
            <span className="text-[10px] text-gray-400">
              {formatDistanceToNow(new Date(signal.published_at), { addSuffix: true })}
            </span>
          </div>
          <h3 className="text-sm font-medium text-[#2F241D] mb-1">{signal.title}</h3>
          <p className="text-xs text-gray-500 line-clamp-2">{signal.summary}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <RelevanceBadge score={signal.relevance_score} />
          {signal.url && (
            <a href={signal.url} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#2F241D]">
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
    return <div className="space-y-4">{Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-24 w-full" />)}</div>;
  }

  if (error) {
    return (
      <div className="text-center py-20">
        <Radio className="h-10 w-10 mx-auto mb-3 text-gray-300" />
        <p className="text-sm text-gray-500">Failed to load signals.</p>
      </div>
    );
  }

  const signals = data?.signals ?? [];

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex gap-1 bg-[#F2F2F2] rounded-lg p-1">
          {SOURCES.map((s) => (
            <button
              key={s}
              onClick={() => setSource(s)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${source === s ? "bg-white text-[#2F241D] shadow-sm" : "text-gray-500 hover:text-[#2F241D]"}`}
            >
              {s === "all" ? "All" : s.replace(/_/g, " ")}
            </button>
          ))}
        </div>
        <button
          onClick={handleRefresh}
          disabled={refresh.isPending}
          className="ml-auto flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md bg-[#FFC425] text-[#2F241D] hover:bg-[#e6b020] disabled:opacity-50 transition-colors"
        >
          {refresh.isPending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <RefreshCw className="h-3.5 w-3.5" />}
          Refresh Signals
        </button>
      </div>

      {/* Count */}
      <p className="text-xs text-gray-500">{data?.count ?? 0} signals</p>

      {/* Feed */}
      <div className="space-y-3">
        {signals.length === 0 ? (
          <div className="text-center py-16">
            <Radio className="h-10 w-10 mx-auto mb-3 text-gray-300" />
            <p className="text-sm text-gray-500">No signals found. Click Refresh to fetch new signals.</p>
          </div>
        ) : (
          signals.map((s) => <SignalCard key={s.id} signal={s} />)
        )}
      </div>
    </div>
  );
}
