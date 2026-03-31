import { useQuery } from "@tanstack/react-query";
import type { Competitor, SignalEvent, AuctionInsightPoint } from "../types/dashboard";
import { mockCompetitors, mockCompetitiveSignals, mockAuctionInsights } from "../mocks/viewMocks";
import { apiFetch } from "../api/client";

type CompetitiveData = {
  competitors: Competitor[];
  signals: SignalEvent[];
  auction: AuctionInsightPoint[];
};

export function useCompetitive(slug: string) {
  return useQuery<{ data: CompetitiveData; isMock: boolean }>({
    queryKey: ["competitive", slug],
    queryFn: async () => {
      try {
        const data = await apiFetch<CompetitiveData>(`/api/clients/${slug}/competitive`);
        return { data, isMock: false };
      } catch {
        return {
          data: { competitors: mockCompetitors, signals: mockCompetitiveSignals, auction: mockAuctionInsights },
          isMock: true,
        };
      }
    },
  });
}
