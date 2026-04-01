import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "../api/client";
import { mockBriefings } from "../mocks/briefingMocks";
import type { Briefing } from "../types/dashboard";

export function useBriefings(slug: string) {
  return useQuery({
    queryKey: ["briefings", slug],
    queryFn: async (): Promise<{ data: Briefing[]; isMock: boolean }> => {
      try {
        const data = await apiFetch<Briefing[]>(`/api/clients/${slug}/briefings`);
        if (data && data.length > 0) return { data, isMock: false };
        return { data: mockBriefings, isMock: true };
      } catch {
        return { data: mockBriefings, isMock: true };
      }
    },
  });
}

export function useGenerateBriefing(slug: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () =>
      apiFetch<Briefing>(`/api/clients/${slug}/briefings/generate`, { method: "POST" }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["briefings", slug] });
    },
  });
}
