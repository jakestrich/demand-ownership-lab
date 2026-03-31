import { DollarSign, Target, TrendingUp, Radio } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useClient } from "@/contexts/ClientContext";
import { useOverviewData } from "../hooks/useOverviewData";
import { MockDataBanner } from "../components/MockDataBanner";
import { KPICard } from "../components/KPICard";
import { CampaignChart } from "../components/CampaignChart";
import { TopCampaignsTable } from "../components/TopCampaignsTable";
import { SignalsFeed } from "../components/SignalsFeed";
import { RecommendationsList } from "../components/RecommendationsList";

function formatCurrency(value: number) {
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `$${(value / 1_000).toFixed(1)}K`;
  return `$${value.toLocaleString()}`;
}

export default function Overview() {
  const { selectedClient, dateRange } = useClient();
  const { data: result, isLoading } = useOverviewData(selectedClient.slug, dateRange);

  if (isLoading || !result) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-[120px] bg-card" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <Skeleton className="lg:col-span-3 h-[400px] bg-card" />
          <Skeleton className="lg:col-span-2 h-[400px] bg-card" />
        </div>
      </div>
    );
  }

  const { kpis } = result.data;

  return (
    <div className="space-y-6">
      <MockDataBanner visible={result.isMock} />
      {/* KPI Cards — 2x2 on mobile, 4 across on desktop */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <KPICard
          title="Total Spend"
          value={formatCurrency(kpis.total_spend)}
          change={kpis.spend_change}
          icon={<DollarSign className="h-4 w-4" />}
        />
        <KPICard
          title="Conversions"
          value={kpis.conversions.toString()}
          change={kpis.conversions_change}
          icon={<Target className="h-4 w-4" />}
        />
        <KPICard
          title="Pipeline Value"
          value={formatCurrency(kpis.pipeline_value)}
          change={kpis.pipeline_change}
          icon={<TrendingUp className="h-4 w-4" />}
        />
        <KPICard
          title="Active Signals"
          value={kpis.active_signals.toString()}
          change={kpis.signals_change}
          icon={<Radio className="h-4 w-4" />}
        />
      </div>

      {/* Main content: chart + table left, signals + recommendations right */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 space-y-6">
          <CampaignChart data={result.data.performance_chart} />
          <TopCampaignsTable campaigns={result.data.top_campaigns} />
        </div>
        <div className="lg:col-span-2 space-y-6">
          <SignalsFeed signals={result.data.recent_signals} />
          <RecommendationsList recommendations={result.data.recommendations} />
        </div>
      </div>
    </div>
  );
}
