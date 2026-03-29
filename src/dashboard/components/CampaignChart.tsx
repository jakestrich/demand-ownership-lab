import { useState } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { CampaignPerformancePoint } from "../types/dashboard";

type Metric = "spend" | "conversions" | "cpc" | "ctr";

const metricLabels: Record<Metric, string> = {
  spend: "Spend",
  conversions: "Conversions",
  cpc: "CPC",
  ctr: "CTR",
};

interface CampaignChartProps {
  data: CampaignPerformancePoint[];
}

export function CampaignChart({ data }: CampaignChartProps) {
  const [activeMetric, setActiveMetric] = useState<Metric>("spend");

  const formatValue = (value: number) => {
    if (activeMetric === "spend") return `$${value.toLocaleString()}`;
    if (activeMetric === "cpc") return `$${value.toFixed(2)}`;
    if (activeMetric === "ctr") return `${value.toFixed(2)}%`;
    return value.toString();
  };

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base text-foreground">Campaign Performance</CardTitle>
          <div className="flex gap-1">
            {(Object.keys(metricLabels) as Metric[]).map((m) => (
              <Button
                key={m}
                variant={activeMetric === m ? "default" : "ghost"}
                size="sm"
                className={`h-7 text-xs ${activeMetric === m ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
                onClick={() => setActiveMetric(m)}
              >
                {metricLabels[m]}
              </Button>
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={data} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
            <defs>
              <linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(43, 100%, 57%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(43, 100%, 57%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(24, 15%, 22%)" />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 11, fill: "hsl(24, 10%, 55%)" }}
              tickFormatter={(d) => new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
              stroke="hsl(24, 15%, 22%)"
            />
            <YAxis
              tick={{ fontSize: 11, fill: "hsl(24, 10%, 55%)" }}
              tickFormatter={formatValue}
              stroke="hsl(24, 15%, 22%)"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(24, 20%, 14%)",
                border: "1px solid hsl(24, 15%, 22%)",
                borderRadius: "12px",
                color: "hsl(0, 0%, 93%)",
                fontSize: "12px",
              }}
              formatter={(value: number) => [formatValue(value), metricLabels[activeMetric]]}
              labelFormatter={(d) => new Date(d).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
            />
            <Area
              type="monotone"
              dataKey={activeMetric}
              stroke="hsl(43, 100%, 57%)"
              strokeWidth={2}
              fill="url(#goldGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
