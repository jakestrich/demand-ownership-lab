import { useQuery } from "@tanstack/react-query";
import type { OverviewData, DateRange } from "../types/dashboard";
import { mockOverviewData } from "../mocks/mockData";
import { apiFetch } from "../api/client";

/** Shape returned by GET /api/clients/:slug/overview (after envelope unwrap) */
interface LiveOverviewResponse {
  google_ads?: { status: string; data?: any };
  hubspot?: { status: string; data?: any };
  linkedin?: { status: string; data?: any };
  total_campaigns?: number;
  active_campaigns?: number;
  total_spend?: number;
  signal_count?: number;
  latest_briefing?: any;
  // Legacy flat fields (kept for backwards compat)
  spend_change?: number;
  total_conversions?: number;
  conversions_change?: number;
  open_deals_value?: number;
  pipeline_change?: number;
  unread_alerts?: number;
  signals_change?: number;
  performance_chart?: any[];
  top_campaigns?: any[];
  recent_signals?: any[];
  recommendations?: any[];
  kpis?: any;
}

function mapToOverviewData(raw: LiveOverviewResponse): OverviewData {
  // If the response already has kpis (legacy shape), pass through
  if (raw.kpis) {
    return {
      kpis: raw.kpis,
      performance_chart: raw.performance_chart ?? [],
      top_campaigns: raw.top_campaigns ?? [],
      recent_signals: raw.recent_signals ?? [],
      recommendations: raw.recommendations ?? [],
    };
  }

  // Extract Google Ads stats
  const gadsData = raw.google_ads?.data;
  const gadsSpend = gadsData?.total_spend ?? gadsData?.spend ?? 0;
  const gadsConversions = gadsData?.total_conversions ?? gadsData?.conversions ?? 0;

  // Extract HubSpot pipeline
  const hsData = raw.hubspot?.data;
  const pipelineValue = hsData?.open_deals_value ?? hsData?.pipeline_value ?? 0;

  // Extract LinkedIn stats
  const liData = raw.linkedin?.data;
  const liSpend = liData?.total_spend ?? liData?.spend ?? 0;
  const liConversions = liData?.total_conversions ?? liData?.conversions ?? 0;

  const totalSpend = raw.total_spend ?? (gadsSpend + liSpend);
  const totalConversions = raw.total_conversions ?? (gadsConversions + liConversions);

  return {
    kpis: {
      total_spend: totalSpend,
      spend_change: raw.spend_change ?? 0,
      conversions: totalConversions,
      conversions_change: raw.conversions_change ?? 0,
      pipeline_value: pipelineValue,
      pipeline_change: raw.pipeline_change ?? 0,
      active_signals: raw.signal_count ?? raw.unread_alerts ?? 0,
      signals_change: raw.signals_change ?? 0,
    },
    performance_chart: raw.performance_chart ?? gadsData?.performance_chart ?? [],
    top_campaigns: raw.top_campaigns ?? gadsData?.campaigns ?? [],
    recent_signals: raw.recent_signals ?? [],
    recommendations: raw.recommendations ?? [],
  };
}

export function useOverviewData(slug: string, dateRange: DateRange) {
  return useQuery<{ data: OverviewData; isMock: boolean }>({
    queryKey: ["overview", slug, dateRange],
    queryFn: async () => {
      try {
        const raw = await apiFetch<LiveOverviewResponse>(
          `/api/clients/${slug}/overview?start_date=${dateRange.start_date}&end_date=${dateRange.end_date}`
        );
        return { data: mapToOverviewData(raw), isMock: false };
      } catch {
        return { data: mockOverviewData, isMock: true };
      }
    },
  });
}
