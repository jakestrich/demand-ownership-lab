import { useState } from "react";
import { useClient } from "@/contexts/ClientContext";
import { useCampaigns, type GoogleCampaign, type LinkedInCampaign } from "../hooks/useCampaigns";
import { Skeleton } from "@/components/ui/skeleton";
import { BarChart3 } from "lucide-react";

function StatusBadge({ status }: { status: string }) {
  const s = status.toUpperCase();
  const color =
    s === "ENABLED" || s === "ACTIVE" ? "bg-green-100 text-green-700" :
    s === "PAUSED" ? "bg-yellow-100 text-yellow-700" :
    "bg-gray-100 text-gray-500";
  return <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${color}`}>{s}</span>;
}

function fmt(n?: number) {
  const v = n ?? 0;
  return v >= 1000 ? `${(v / 1000).toFixed(1)}K` : v.toLocaleString();
}

function currency(n?: number) {
  return `$${(n ?? 0).toFixed(2)}`;
}

export default function Campaigns() {
  const { selectedClient } = useClient();
  const { data, isLoading, error } = useCampaigns(selectedClient.slug);
  const [tab, setTab] = useState<"google" | "linkedin">("google");

  if (isLoading) {
    return <div className="space-y-4"><Skeleton className="h-10 w-64" /><Skeleton className="h-96 w-full" /></div>;
  }

  if (error) {
    return (
      <div className="text-center py-20">
        <BarChart3 className="h-10 w-10 mx-auto mb-3 text-gray-300" />
        <p className="text-sm text-gray-500">Failed to load campaigns. Check that the API is connected.</p>
      </div>
    );
  }

  const googleCampaigns = data?.google?.campaigns ?? [];
  const linkedinCampaigns = data?.linkedin?.campaigns ?? [];

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex gap-1 bg-[#F2F2F2] rounded-lg p-1 w-fit">
        <button
          onClick={() => setTab("google")}
          className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${tab === "google" ? "bg-white text-[#2F241D] shadow-sm" : "text-gray-500 hover:text-[#2F241D]"}`}
        >
          Google Ads ({googleCampaigns.length})
        </button>
        <button
          onClick={() => setTab("linkedin")}
          className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${tab === "linkedin" ? "bg-white text-[#2F241D] shadow-sm" : "text-gray-500 hover:text-[#2F241D]"}`}
        >
          LinkedIn Ads ({linkedinCampaigns.length})
        </button>
      </div>

      {/* Google Tab */}
      {tab === "google" && (
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#F2F2F2]">
                  <th className="text-left p-3 font-semibold text-[#2F241D]">Campaign</th>
                  <th className="text-left p-3 font-semibold text-[#2F241D]">Status</th>
                  <th className="text-right p-3 font-semibold text-[#2F241D]">Impressions</th>
                  <th className="text-right p-3 font-semibold text-[#2F241D]">Clicks</th>
                  <th className="text-right p-3 font-semibold text-[#2F241D]">Cost</th>
                  <th className="text-right p-3 font-semibold text-[#2F241D]">Conv.</th>
                  <th className="text-right p-3 font-semibold text-[#2F241D]">CTR</th>
                  <th className="text-right p-3 font-semibold text-[#2F241D]">CPC</th>
                </tr>
              </thead>
              <tbody>
                {googleCampaigns.length === 0 ? (
                  <tr><td colSpan={8} className="p-8 text-center text-gray-400">No Google campaigns found</td></tr>
                ) : (
                  googleCampaigns.map((c, i) => (
                    <tr key={c.id} className={`border-t border-gray-100 hover:bg-[#FAFAFA] ${i % 2 === 1 ? "bg-[#F9F9F9]" : ""}`}>
                      <td className="p-3 font-medium text-[#2F241D]">{c.name}</td>
                      <td className="p-3"><StatusBadge status={c.status} /></td>
                      <td className="p-3 text-right text-gray-600">{fmt(c.metrics.impressions)}</td>
                      <td className="p-3 text-right text-gray-600">{fmt(c.metrics.clicks)}</td>
                      <td className="p-3 text-right font-medium">{currency(c.metrics.cost)}</td>
                      <td className="p-3 text-right text-gray-600">{c.metrics.conversions}</td>
                      <td className="p-3 text-right text-gray-600">{((c.metrics.ctr ?? 0) * 100).toFixed(2)}%</td>
                      <td className="p-3 text-right text-gray-600">{currency(c.metrics.cpc)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* LinkedIn Tab */}
      {tab === "linkedin" && (
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#F2F2F2]">
                  <th className="text-left p-3 font-semibold text-[#2F241D]">Campaign</th>
                  <th className="text-left p-3 font-semibold text-[#2F241D]">Status</th>
                  <th className="text-right p-3 font-semibold text-[#2F241D]">Impressions</th>
                  <th className="text-right p-3 font-semibold text-[#2F241D]">Clicks</th>
                  <th className="text-right p-3 font-semibold text-[#2F241D]">Cost (USD)</th>
                </tr>
              </thead>
              <tbody>
                {linkedinCampaigns.length === 0 ? (
                  <tr><td colSpan={5} className="p-8 text-center text-gray-400">No LinkedIn campaigns found</td></tr>
                ) : (
                  linkedinCampaigns.map((c, i) => (
                    <tr key={c.id} className={`border-t border-gray-100 hover:bg-[#FAFAFA] ${i % 2 === 1 ? "bg-[#F9F9F9]" : ""}`}>
                      <td className="p-3 font-medium text-[#2F241D]">{c.name}</td>
                      <td className="p-3"><StatusBadge status={c.status} /></td>
                      <td className="p-3 text-right text-gray-600">{fmt(c.metrics.impressions)}</td>
                      <td className="p-3 text-right text-gray-600">{fmt(c.metrics.clicks)}</td>
                      <td className="p-3 text-right font-medium">{currency(c.metrics.costInUsd)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
