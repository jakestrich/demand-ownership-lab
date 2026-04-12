import { useClient } from "@/contexts/ClientContext";
import { useCampaigns } from "../hooks/useCampaigns";
import { useSignals } from "../hooks/useSignals";
import { useDateRange } from "../hooks/useDateRange";
import { DateRangePicker } from "../components/DateRangePicker";
import { Skeleton } from "@/components/ui/skeleton";
import { DollarSign, BarChart3, Radio, TrendingUp } from "lucide-react";

function KPICard({ title, value, icon }: { title: string; value: string; icon: React.ReactNode }) {
  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-[0_1px_3px_rgba(0,0,0,0.3)]">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-muted-foreground">{title}</span>
        <span className="text-muted-foreground">{icon}</span>
      </div>
      <p className="text-[28px] font-bold text-foreground tabular-nums">{value}</p>
    </div>
  );
}

export default function Overview() {
  const { selectedClient } = useClient();
  const dateRange = useDateRange();
  const { data: campaigns, isLoading: loadingCampaigns } = useCampaigns(selectedClient.slug, dateRange.startStr, dateRange.endStr);
  const { data: signals, isLoading: loadingSignals } = useSignals(selectedClient.slug);

  const isLoading = loadingCampaigns || loadingSignals;

  const googleCampaigns = campaigns?.google?.campaigns ?? [];
  const linkedinCampaigns = campaigns?.linkedin?.campaigns ?? [];
  const totalCampaigns = googleCampaigns.length + linkedinCampaigns.length;
  const totalSpend = googleCampaigns.reduce((s, c) => s + (c.metrics?.cost ?? 0), 0)
    + linkedinCampaigns.reduce((s, c) => s + (c.metrics?.costInUsd ?? 0), 0);
  const totalClicks = googleCampaigns.reduce((s, c) => s + (c.metrics?.clicks ?? 0), 0)
    + linkedinCampaigns.reduce((s, c) => s + (c.metrics?.clicks ?? 0), 0);
  const signalCount = signals?.count ?? 0;

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <DateRangePicker preset={dateRange.preset} startDate={dateRange.startDate} endDate={dateRange.endDate} label={dateRange.label} onPreset={dateRange.setPreset} onCustomRange={dateRange.setCustomRange} />
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-[100px] bg-card" />)}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <KPICard title="Total Spend" value={`$${totalSpend.toFixed(2)}`} icon={<DollarSign className="h-4 w-4" />} />
            <KPICard title="Total Campaigns" value={totalCampaigns.toString()} icon={<BarChart3 className="h-4 w-4" />} />
            <KPICard title="Total Clicks" value={totalClicks.toLocaleString()} icon={<TrendingUp className="h-4 w-4" />} />
            <KPICard title="Active Signals" value={signalCount.toString()} icon={<Radio className="h-4 w-4" />} />
          </div>

          <div className="bg-card rounded-xl border border-border p-6 shadow-[0_1px_3px_rgba(0,0,0,0.3)]">
            <h3 className="text-sm font-medium text-muted-foreground mb-2">Quick Summary</h3>
            <p className="text-sm text-secondary-foreground">
              {selectedClient.name} has {totalCampaigns} campaigns across Google Ads and LinkedIn Ads
              with a total spend of ${totalSpend.toFixed(2)} and {signalCount} market signals detected.
            </p>
          </div>
        </>
      )}
    </div>
  );
}
