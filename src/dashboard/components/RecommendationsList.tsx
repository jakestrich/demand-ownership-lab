import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, X } from "lucide-react";
import type { Recommendation } from "../types/dashboard";

interface RecommendationsListProps {
  recommendations: Recommendation[];
}

const priorityColors: Record<string, string> = {
  high: "bg-red-500/15 text-red-400",
  medium: "bg-amber-500/15 text-amber-400",
  low: "bg-zinc-500/15 text-zinc-400",
};

export function RecommendationsList({ recommendations: initial }: RecommendationsListProps) {
  const [items, setItems] = useState(initial);

  const handleAction = (id: string, status: "approved" | "dismissed") => {
    setItems((prev) => prev.filter((r) => r.id !== id));
    // TODO: PATCH /api/clients/{slug}/recommendations/{id}
  };

  const pending = items.filter((r) => r.status === "pending");

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base text-foreground">Recommendations</CardTitle>
          <span className="text-xs text-muted-foreground">{pending.length} pending</span>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="max-h-[300px] overflow-y-auto">
          {pending.length === 0 ? (
            <div className="px-5 py-8 text-center text-sm text-muted-foreground">
              All caught up — no pending recommendations.
            </div>
          ) : (
            pending.map((rec) => (
              <div key={rec.id} className="px-5 py-3 border-b border-border last:border-0">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${priorityColors[rec.priority]}`}>
                    {rec.priority}
                  </span>
                  <span className="text-xs font-medium text-foreground">{rec.rule_name}</span>
                </div>
                <p className="text-sm text-muted-foreground mb-2">{rec.suggested_action}</p>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    className="h-7 text-xs bg-primary text-primary-foreground hover:bg-primary/80"
                    onClick={() => handleAction(rec.id, "approved")}
                  >
                    <Check className="h-3 w-3 mr-1" /> Approve
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-7 text-xs text-muted-foreground hover:text-foreground"
                    onClick={() => handleAction(rec.id, "dismissed")}
                  >
                    <X className="h-3 w-3 mr-1" /> Dismiss
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
