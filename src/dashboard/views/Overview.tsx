import { useClient } from "@/contexts/ClientContext";
import { useCampaigns } from "../hooks/useCampaigns";
import { useSignals } from "../hooks/useSignals";
import { Skeleton } from "@/components/ui/skeleton";
import { DollarSign, BarChart3, Radio, TrendingUp } from "lucide-react";

function KPICard({ title, value, icon }: { title: string; value: string; icon: React.ReactNode }) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-5">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">{title}</span>
        <span className="text-gray-400">{icon}</span>
      </div>
      <p className="text-2xl font-bold text-[#2F241D]">{value}</p>
    </div>
  );
}

export default function Overview() {
  const { selectedClient } = useClient();
  const { data: campaigns, isLoading: loadingCampaigns } = useCampaigns(selectedClient.slug);
  const { data: signals, isLoading: loadingSignals } = useSignals(selectedClient.slug);

  const isLoading = loadingCampaigns || loadingSignals;

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-[100px]" />)}
      </div>
    );
  }

  // Compute summary from campaigns data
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
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard title="Total Spend" value={`$${totalSpend.toFixed(2)}`} icon={<DollarSign className="h-4 w-4" />} />
        <KPICard title="Total Campaigns" value={totalCampaigns.toString()} icon={<BarChart3 className="h-4 w-4" />} />
        <KPICard title="Total Clicks" value={totalClicks.toLocaleString()} icon={<TrendingUp className="h-4 w-4" />} />
        <KPICard title="Active Signals" value={signalCount.toString()} icon={<Radio className="h-4 w-4" />} />
      </div>

      <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
        <h3 className="text-sm font-semibold text-[#2F241D] mb-2">Quick Summary</h3>
        <p className="text-sm text-gray-500">
          {selectedClient.name} has {totalCampaigns} campaigns across Google Ads and LinkedIn Ads
          with a total spend of ${totalSpend.toFixed(2)} and {signalCount} market signals detected.
        </p>
      </div>
    </div>
  );
}
