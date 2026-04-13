import { useState, useRef, useEffect } from "react";
import { ArrowRight, ChevronDown, ChevronUp, Loader2, Sparkles } from "lucide-react";
import { useClient } from "@/contexts/ClientContext";
import { useAskQuery } from "../hooks/useAskQuery";
import { ErrorCard } from "./ErrorCard";
import { SkeletonShimmer } from "./SkeletonShimmer";

const SOURCE_COLORS: Record<string, { bg: string; text: string }> = {
  google_ads: { bg: "rgba(220,160,60,.15)", text: "#dca03c" },
  linkedin_ads: { bg: "rgba(72,120,220,.15)", text: "#7eaaff" },
  signals: { bg: "rgba(74,222,128,.12)", text: "#4ade80" },
  pipeline: { bg: "rgba(168,108,220,.15)", text: "#b87fff" },
  campaigns: { bg: "rgba(220,160,60,.15)", text: "#dca03c" },
};

function SourcePill({ source }: { source: string }) {
  const key = source.toLowerCase().replace(/\s+/g, "_");
  const c = SOURCE_COLORS[key] || { bg: "rgba(151,139,130,.15)", text: "#978B82" };
  return (
    <span className="inline-flex text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full whitespace-nowrap" style={{ backgroundColor: c.bg, color: c.text }}>
      {source.replace(/_/g, " ")}
    </span>
  );
}

interface AskPanelProps {
  defaultOpen?: boolean;
  onToggle?: (open: boolean) => void;
}

export function AskPanel({ defaultOpen = false, onToggle }: AskPanelProps) {
  const { selectedClient } = useClient();
  const { answer, sources, isLoading, error, ask, reset } = useAskQuery(selectedClient.slug);
  const [open, setOpen] = useState(defaultOpen);
  const [input, setInput] = useState("");
  const [answerExpanded, setAnswerExpanded] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setOpen(defaultOpen);
  }, [defaultOpen]);

  const handleToggle = () => {
    const next = !open;
    setOpen(next);
    onToggle?.(next);
    if (next) setTimeout(() => inputRef.current?.focus(), 100);
  };

  const handleSubmit = () => {
    const q = input.trim();
    if (!q || isLoading) return;
    setAnswerExpanded(true);
    ask(q);
  };

  const hasResponse = answer || error;

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden">
      {/* Header toggle */}
      <button onClick={handleToggle} className="w-full flex items-center gap-2 px-5 py-3 text-left hover:bg-[hsla(43,100%,57%,0.05)] transition-colors">
        <Sparkles className="h-4 w-4 text-[hsl(var(--gold))]" />
        <span className="text-[13px] font-semibold text-foreground flex-1">Ask about your data</span>
        {open ? <ChevronUp className="h-4 w-4 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 text-muted-foreground" />}
      </button>

      {open && (
        <div className="px-5 pb-5 space-y-3">
          {/* Input bar */}
          <div className="flex gap-2">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
              disabled={isLoading}
              placeholder="Ask about your data... e.g. How much did we spend last week?"
              className="flex-1 h-10 rounded-lg border border-border bg-background px-3 text-[14px] text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-[hsl(var(--gold))] disabled:opacity-50 transition-colors"
            />
            <button
              onClick={handleSubmit}
              disabled={isLoading || !input.trim()}
              className="h-10 w-10 shrink-0 rounded-lg bg-[hsl(var(--gold))] flex items-center justify-center disabled:opacity-50 transition-opacity"
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin text-background" />
              ) : (
                <ArrowRight className="h-4 w-4 text-background" />
              )}
            </button>
          </div>

          {/* Loading state */}
          {isLoading && (
            <div className="rounded-lg border border-[hsla(43,100%,57%,0.1)] bg-card p-4 space-y-3">
              <p className="text-[13px] text-muted-foreground animate-pulse">Analyzing your data...</p>
              <SkeletonShimmer className="h-4 w-full" />
              <SkeletonShimmer className="h-4 w-3/4" />
              <SkeletonShimmer className="h-4 w-1/2" />
            </div>
          )}

          {/* Error */}
          {error && <ErrorCard message={error} onRetry={() => ask(input.trim())} />}

          {/* Answer */}
          {answer && (
            <div className="rounded-lg border border-[hsla(43,100%,57%,0.1)] bg-card p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Answer</span>
                <button onClick={() => setAnswerExpanded(!answerExpanded)} className="text-muted-foreground hover:text-foreground transition-colors">
                  {answerExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                </button>
              </div>
              {answerExpanded && (
                <>
                  <p className="text-[14px] text-foreground leading-relaxed whitespace-pre-wrap">{answer}</p>
                  {sources.length > 0 && (
                    <div className="flex items-center gap-2 pt-1">
                      <span className="text-[11px] text-muted-foreground">Sources:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {sources.map((s) => <SourcePill key={s} source={s} />)}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
