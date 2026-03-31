import { useQuery } from "@tanstack/react-query";
import type { Campaign, DateRange } from "../types/dashboard";
import { mockCampaignsExpanded } from "../mocks/campaignDetailMocks";
import { apiFetch } from "../api/client";

export function useCampaigns(slug: string, dateRange: DateRange) {
  return useQuery<{ data: Campaign[]; isMock: boolean }>({
    queryKey: ["campaigns", slug, dateRange],
    queryFn: async () => {
      try {
        const data = await apiFetch<Campaign[]>(
          `/api/clients/${slug}/campaigns?start_date=${dateRange.start_date}&end_date=${dateRange.end_date}`
        );
        return { data, isMock: false };
      } catch {
        return { data: mockCampaignsExpanded, isMock: true };
      }
    },
  });
}
