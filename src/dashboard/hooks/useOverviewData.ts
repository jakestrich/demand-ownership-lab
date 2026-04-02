import { useQuery } from "@tanstack/react-query";
import type { OverviewData, DateRange } from "../types/dashboard";
import { mockOverviewData } from "../mocks/mockData";
import { apiFetch } from "../api/client";

export function useOverviewData(slug: string, dateRange: DateRange) {
  return useQuery<{ data: OverviewData; isMock: boolean }>({
    queryKey: ["overview", slug, dateRange],
    queryFn: async () => {
      try {
        const raw = await apiFetch<any>(
          `/api/clients/${slug}/overview?start_date=${dateRange.start_date}&end_date=${dateRange.end_date}`
        );
        // Backend returns flat object; map to expected OverviewData shape
        if (raw && typeof raw.total_spend === "number" && !raw.kpis) {
          const mapped: OverviewData = {
            kpis: {
              total_spend: raw.total_spend ?? 0,
              spend_change: raw.spend_change ?? 0,
              conversions: raw.total_conversions ?? 0,
              conversions_change: raw.conversions_change ?? 0,
              pipeline_value: raw.open_deals_value ?? 0,
              pipeline_change: raw.pipeline_change ?? 0,
              active_signals: raw.unread_alerts ?? 0,
              signals_change: raw.signals_change ?? 0,
            },
            performance_chart: raw.performance_chart ?? [],
            top_campaigns: raw.top_campaigns ?? [],
            recent_signals: raw.recent_signals ?? [],
            recommendations: raw.recommendations ?? [],
          };
          return { data: mapped, isMock: false };
        }
        return { data: raw as OverviewData, isMock: false };
      } catch {
        return { data: mockOverviewData, isMock: true };
      }
    },
  });
}
