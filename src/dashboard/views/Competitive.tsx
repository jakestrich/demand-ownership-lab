import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ExternalLink, Swords } from "lucide-react";
import { EmptyState } from "../components/EmptyState";
import { MockDataBanner } from "../components/MockDataBanner";
import { Area, AreaChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { formatDistanceToNow } from "date-fns";
import type { Competitor as CompetitorType, SignalEvent, AuctionInsightPoint } from "../types/dashboard";
import { useCompetitive } from "../hooks/useCompetitive";
import { useClient } from "@/contexts/ClientContext";

const SOURCE_COLORS: Record<string, string> = {
  Competitor: "bg-red-500/20 text-red-400",
};
const EVENT_COLORS: Record<string, string> = {
  competitor_new_product: "text-blue-400",
  competitor_hiring: "text-green-400",
  competitor_new_reviews: "text-yellow-400",
  competitor_rating_change: "text-purple-400",
  competitor_impression_share_surge: "text-orange-400",
};

function CompetitorCard({ competitor }: { competitor: CompetitorType }) {
  return (
    <Card className="bg-card border-border min-w-[260px] flex-shrink-0">
      <CardContent className="p-4 space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">{competitor.name}</h3>
          <Badge variant="secondary" className="text-xs">{competitor.signal_count} events</Badge>
        </div>
        <a href={`https://${competitor.domain}`} target="_blank" rel="noopener noreferrer" className="text-xs text-muted-foreground hover:text-foreground">{competitor.domain}</a>
        <p className="text-xs text-muted-foreground">{competitor.latest_event}</p>
        <p className="text-[10px] text-muted-foreground">{formatDistanceToNow(new Date(competitor.latest_event_date), { addSuffix: true })}</p>
      </CardContent>
    </Card>
  );
}

function SignalCard({ signal }: { signal: SignalEvent }) {
  return (
    <Card className="bg-card border-border">
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className={`text-[10px] uppercase tracking-wider ${EVENT_COLORS[signal.event_type] || "text-muted-foreground"}`}>{signal.event_type.replace(/_/g, " ")}</span>
            <p className="text-sm mt-1">{signal.summary}</p>
            <p className="text-xs text-muted-foreground mt-1">{formatDistanceToNow(new Date(signal.date), { addSuffix: true })}</p>
          </div>
          {signal.url && <a href={signal.url} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground flex-shrink-0"><ExternalLink className="h-3.5 w-3.5" /></a>}
        </div>
      </CardContent>
    </Card>
  );
}

const LINE_COLORS = { client: "#FFC425", labvantage: "#94a3b8", labware: "#60a5fa", benchling: "#4ade80", sapio: "#c084fc" };

export default function Competitive() {
  const { data, isLoading } = useQuery({
    queryKey: ["competitive"],
    queryFn: () => new Promise<{ competitors: CompetitorType[]; signals: SignalEvent[]; auction: AuctionInsightPoint[] }>((r) =>
      setTimeout(() => r({ competitors: mockCompetitors, signals: mockCompetitiveSignals, auction: mockAuctionInsights }), 500)
    ),
  });

  if (isLoading || !data) {
    return <div className="space-y-4">{Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-40 w-full" />)}</div>;
  }

  // Group signals by competitor
  const grouped = data.competitors.map((c) => ({
    competitor: c,
    signals: data.signals.filter((s) => s.company_name === c.name),
  }));

  if (data.competitors.length === 0) {
    return (
      <EmptyState
        icon={Swords}
        title="No competitors tracked"
        description="Add competitor domains in Settings to start monitoring their market activity, hiring, and product launches."
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Competitor overview cards */}
      <div className="flex gap-4 overflow-x-auto pb-2">
        {data.competitors.map((c) => <CompetitorCard key={c.name} competitor={c} />)}
      </div>

      {/* Grouped signal feed */}
      <div className="space-y-6">
        {grouped.map(({ competitor, signals }) => (
          signals.length > 0 && (
            <div key={competitor.name} className="space-y-2">
              <h3 className="text-sm font-semibold text-foreground">{competitor.name}</h3>
              {signals.map((s) => <SignalCard key={s.id} signal={s} />)}
            </div>
          )
        ))}
      </div>

      {/* Auction Insights Chart */}
      <Card className="bg-card border-border">
        <CardHeader><CardTitle className="text-base">Auction Insights — Impression Share</CardTitle></CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={320}>
            <AreaChart data={data.auction}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} tickFormatter={(v) => v.slice(5)} />
              <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} tickFormatter={(v) => `${v.toFixed(0)}%`} />
              <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12, color: "hsl(var(--foreground))" }} formatter={(v: number) => `${v.toFixed(1)}%`} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Area type="monotone" dataKey="client" name="Your Client" stroke={LINE_COLORS.client} fill={LINE_COLORS.client} fillOpacity={0.15} strokeWidth={2} />
              <Area type="monotone" dataKey="labvantage" name="LabVantage" stroke={LINE_COLORS.labvantage} fill="transparent" strokeWidth={1.5} />
              <Area type="monotone" dataKey="labware" name="LabWare" stroke={LINE_COLORS.labware} fill="transparent" strokeWidth={1.5} />
              <Area type="monotone" dataKey="benchling" name="Benchling" stroke={LINE_COLORS.benchling} fill="transparent" strokeWidth={1.5} />
              <Area type="monotone" dataKey="sapio" name="Sapio Sciences" stroke={LINE_COLORS.sapio} fill="transparent" strokeWidth={1.5} />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}