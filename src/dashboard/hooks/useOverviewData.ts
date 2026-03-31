import { useQuery } from "@tanstack/react-query";
import type { OverviewData, DateRange } from "../types/dashboard";
import { mockOverviewData } from "../mocks/mockData";
import { apiFetch } from "../api/client";

export function useOverviewData(slug: string, dateRange: DateRange) {
  return useQuery<{ data: OverviewData; isMock: boolean }>({
    queryKey: ["overview", slug, dateRange],
    queryFn: async () => {
      try {
        const data = await apiFetch<OverviewData>(
          `/api/clients/${slug}/overview?start_date=${dateRange.start_date}&end_date=${dateRange.end_date}`
        );
        return { data, isMock: false };
      } catch {
        return { data: mockOverviewData, isMock: true };
      }
    },
  });
}
