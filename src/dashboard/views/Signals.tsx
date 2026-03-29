import { Radio } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function Signals() {
  return (
    <Card className="bg-card border-border">
      <CardContent className="flex flex-col items-center justify-center py-16 text-center">
        <Radio className="h-10 w-10 text-muted-foreground mb-4" />
        <h2 className="text-lg font-semibold text-foreground mb-2">Signals</h2>
        <p className="text-sm text-muted-foreground max-w-md">
          FDA approvals, clinical trials, funding rounds, patent events, and competitive intelligence — all in one feed. Coming in Phase 2.
        </p>
      </CardContent>
    </Card>
  );
}
