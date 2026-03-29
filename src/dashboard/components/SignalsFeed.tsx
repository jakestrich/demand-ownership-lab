import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink } from "lucide-react";
import type { SignalEvent } from "../types/dashboard";

const sourceColors: Record<string, string> = {
  openFDA: "bg-emerald-500/15 text-emerald-400",
  ClinicalTrials: "bg-blue-500/15 text-blue-400",
  "SEC EDGAR": "bg-amber-500/15 text-amber-400",
  PubMed: "bg-purple-500/15 text-purple-400",
  Competitor: "bg-red-500/15 text-red-400",
  PDUFA: "bg-cyan-500/15 text-cyan-400",
};

function ScoreBadge({ score }: { score: number }) {
  const color =
    score >= 80 ? "bg-emerald-500/15 text-emerald-400" :
    score >= 50 ? "bg-amber-500/15 text-amber-400" :
    "bg-zinc-500/15 text-zinc-400";
  return <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${color}`}>{score}</span>;
}

interface SignalsFeedProps {
  signals: SignalEvent[];
}

export function SignalsFeed({ signals }: SignalsFeedProps) {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-2">
        <CardTitle className="text-base text-foreground">Recent Signals</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="max-h-[360px] overflow-y-auto">
          {signals.map((signal) => (
            <div key={signal.id} className="px-5 py-3 border-b border-border last:border-0 hover:bg-secondary/30 transition-colors">
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${sourceColors[signal.source] || "bg-zinc-500/15 text-zinc-400"}`}>
                    {signal.source}
                  </span>
                  <span className="text-xs text-muted-foreground">{signal.event_type}</span>
                </div>
                <div className="flex items-center gap-2">
                  <ScoreBadge score={signal.relevance_score} />
                  <a href={signal.url} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
              <p className="text-sm text-foreground leading-snug mb-1">{signal.summary}</p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>{signal.company_name}</span>
                <span>·</span>
                <span>{new Date(signal.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
