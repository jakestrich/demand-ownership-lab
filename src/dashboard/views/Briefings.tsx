import { format } from "date-fns";
import {
  Newspaper,
  ArrowUp,
  ArrowDown,
  Loader2,
  Slack,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { MockDataBanner } from "../components/MockDataBanner";
import { useBriefings, useGenerateBriefing } from "../hooks/useBriefings";
import { useClientContext } from "@/contexts/ClientContext";
import { useToast } from "@/hooks/use-toast";
import type { Briefing } from "../types/dashboard";

function relevanceColor(score: number) {
  if (score >= 85) return "bg-green-500/20 text-green-400 border-green-500/30";
  if (score >= 70) return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
  return "bg-muted text-muted-foreground";
}

function priorityColor(p: string) {
  if (p === "high") return "bg-red-500/20 text-red-400 border-red-500/30";
  if (p === "medium") return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
  return "bg-muted text-muted-foreground";
}

function BriefingSections({ briefing }: { briefing: Briefing }) {
  const { toast } = useToast();

  return (
    <div className="grid gap-4">
      {/* Top Signals */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Top Signals</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {briefing.top_signals.map((s, i) => (
            <div key={i} className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{s.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{s.summary}</p>
                <span className="text-xs text-muted-foreground">{s.source}</span>
              </div>
              <Badge variant="outline" className={relevanceColor(s.relevance_score)}>
                {s.relevance_score}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Campaign Performance */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Campaign Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {briefing.campaign_performance.map((c, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <span className="font-medium truncate flex-1">{c.name}</span>
                <div className="flex items-center gap-4 text-xs">
                  <span className="text-muted-foreground">
                    ${c.spend.toLocaleString()}
                  </span>
                  <span className="flex items-center gap-1">
                    {c.spend_change >= 0 ? (
                      <ArrowUp className="h-3 w-3 text-green-400" />
                    ) : (
                      <ArrowDown className="h-3 w-3 text-red-400" />
                    )}
                    <span className={c.spend_change >= 0 ? "text-green-400" : "text-red-400"}>
                      {Math.abs(c.spend_change)}%
                    </span>
                  </span>
                  <span>{c.conversions} conv</span>
                  <span className="flex items-center gap-1">
                    {c.conversions_change >= 0 ? (
                      <ArrowUp className="h-3 w-3 text-green-400" />
                    ) : (
                      <ArrowDown className="h-3 w-3 text-red-400" />
                    )}
                    <span className={c.conversions_change >= 0 ? "text-green-400" : "text-red-400"}>
                      {Math.abs(c.conversions_change)}%
                    </span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Pipeline Changes */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Pipeline Changes</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          {briefing.pipeline_changes.new_deals.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-muted-foreground mb-1">New Deals</p>
              {briefing.pipeline_changes.new_deals.map((d, i) => (
                <p key={i}>{d.name} — ${d.amount.toLocaleString()} ({d.company})</p>
              ))}
            </div>
          )}
          {briefing.pipeline_changes.stage_movements.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-muted-foreground mb-1">Stage Movements</p>
              {briefing.pipeline_changes.stage_movements.map((m, i) => (
                <p key={i}>{m.name}: {m.from} → {m.to}</p>
              ))}
            </div>
          )}
          {briefing.pipeline_changes.closed_won.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-green-400 mb-1">Closed Won</p>
              {briefing.pipeline_changes.closed_won.map((d, i) => (
                <p key={i}>{d.name} — ${d.amount.toLocaleString()}</p>
              ))}
            </div>
          )}
          {briefing.pipeline_changes.closed_lost.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-red-400 mb-1">Closed Lost</p>
              {briefing.pipeline_changes.closed_lost.map((d, i) => (
                <p key={i}>{d.name} — ${d.amount.toLocaleString()}</p>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Competitive Moves */}
      {briefing.competitive_moves.length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Competitive Moves</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {briefing.competitive_moves.map((c, i) => (
              <div key={i} className="text-sm">
                <span className="font-medium">{c.competitor}:</span>{" "}
                <span className="text-muted-foreground">{c.summary}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Recommended Actions */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Recommended Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {briefing.recommended_actions.map((a) => (
            <div key={a.id} className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <Badge variant="outline" className={priorityColor(a.priority)}>
                  {a.priority}
                </Badge>
                <span className={`text-sm ${a.status === "completed" ? "line-through text-muted-foreground" : ""}`}>
                  {a.action}
                </span>
              </div>
              {a.status === "pending" && (
                <Button
                  size="sm"
                  variant="gold-outline"
                  onClick={() => toast({ title: "Action queued", description: a.action })}
                >
                  Take Action
                </Button>
              )}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

export default function Briefings() {
  const { selectedClient } = useClientContext();
  const slug = selectedClient?.slug ?? "default";
  const { data: result, isLoading } = useBriefings(slug);
  const generate = useGenerateBriefing(slug);
  const { toast } = useToast();

  const briefings = result?.data ?? [];
  const isMock = result?.isMock ?? true;
  const latest = briefings[0];
  const previous = briefings.slice(1);

  const handleGenerate = () => {
    generate.mutate(undefined, {
      onSuccess: () => toast({ title: "Briefing generated" }),
      onError: () => toast({ title: "Generation failed", description: "Using sample data.", variant: "destructive" }),
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <MockDataBanner visible={isMock} />

      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Weekly Briefings</h1>
        <Button variant="gold" onClick={handleGenerate} disabled={generate.isPending}>
          {generate.isPending && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
          Generate Briefing
        </Button>
      </div>

      {!latest ? (
        <Card className="flex flex-col items-center justify-center py-16 text-center">
          <Newspaper className="h-12 w-12 text-muted-foreground mb-4" />
          <p className="text-lg font-medium mb-1">No briefings yet</p>
          <p className="text-sm text-muted-foreground mb-6">
            Your first weekly briefing will be generated on Monday.
          </p>
          <Button variant="gold" onClick={handleGenerate} disabled={generate.isPending}>
            {generate.isPending && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
            Generate Now
          </Button>
        </Card>
      ) : (
        <>
          {/* Latest Briefing */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between flex-wrap gap-2">
                <CardTitle className="text-lg">
                  {format(new Date(latest.week_start), "MMM d")} –{" "}
                  {format(new Date(latest.week_end), "MMM d, yyyy")}
                </CardTitle>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">
                    Generated {format(new Date(latest.generated_at), "MMM d, h:mm a")}
                  </span>
                  <Badge
                    variant="outline"
                    className={
                      latest.slack_delivered
                        ? "bg-green-500/20 text-green-400 border-green-500/30"
                        : "bg-muted text-muted-foreground"
                    }
                  >
                    <Slack className="h-3 w-3 mr-1" />
                    {latest.slack_delivered ? "Sent to Slack" : "Not sent"}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <BriefingSections briefing={latest} />
            </CardContent>
          </Card>

          {/* Previous Briefings */}
          {previous.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-lg font-semibold">Previous Briefings</h2>
              {previous.map((b) => (
                <Collapsible key={b.id}>
                  <Card>
                    <CollapsibleTrigger className="w-full">
                      <CardHeader className="flex flex-row items-center justify-between cursor-pointer">
                        <CardTitle className="text-base">
                          {format(new Date(b.week_start), "MMM d")} –{" "}
                          {format(new Date(b.week_end), "MMM d, yyyy")}
                        </CardTitle>
                        <div className="flex items-center gap-2">
                          <Badge
                            variant="outline"
                            className={
                              b.slack_delivered
                                ? "bg-green-500/20 text-green-400 border-green-500/30"
                                : "bg-muted text-muted-foreground"
                            }
                          >
                            <Slack className="h-3 w-3 mr-1" />
                            {b.slack_delivered ? "Sent" : "Not sent"}
                          </Badge>
                          <ChevronDown className="h-4 w-4 text-muted-foreground transition-transform" />
                        </div>
                      </CardHeader>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <CardContent>
                        <BriefingSections briefing={b} />
                      </CardContent>
                    </CollapsibleContent>
                  </Card>
                </Collapsible>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
