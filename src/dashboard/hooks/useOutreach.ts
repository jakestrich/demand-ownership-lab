import { useQuery } from "@tanstack/react-query";
import type { PartnerMetric, AdChange } from "../types/dashboard";
import { mockPartnerMetrics, mockAdChanges } from "../mocks/viewMocks";
import { apiFetch } from "../api/client";

export function usePartnerMetrics(slug: string) {
  return useQuery<{ data: PartnerMetric[]; isMock: boolean }>({
    queryKey: ["partner-metrics", slug],
    queryFn: async () => {
      try {
        const data = await apiFetch<PartnerMetric[]>(`/api/clients/${slug}/outreach/partners`);
        return { data, isMock: false };
      } catch {
        return { data: mockPartnerMetrics, isMock: true };
      }
    },
  });
}

export function useAdChanges(slug: string) {
  return useQuery<{ data: AdChange[]; isMock: boolean }>({
    queryKey: ["ad-changes", slug],
    queryFn: async () => {
      try {
        const data = await apiFetch<AdChange[]>(`/api/clients/${slug}/outreach/ad-changes`);
        return { data, isMock: false };
      } catch {
        return { data: mockAdChanges, isMock: true };
      }
    },
  });
}
