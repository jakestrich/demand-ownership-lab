import { useQuery } from "@tanstack/react-query";
import type { SignalEvent, DiscoveredAccount } from "../types/dashboard";
import { mockSignalsExtended, mockDiscoveredAccounts } from "../mocks/viewMocks";
import { apiFetch } from "../api/client";

export function useSignals(slug: string) {
  return useQuery<{ data: { signals: SignalEvent[]; accounts: DiscoveredAccount[] }; isMock: boolean }>({
    queryKey: ["signals", slug],
    queryFn: async () => {
      try {
        const data = await apiFetch<{ signals: SignalEvent[]; accounts: DiscoveredAccount[] }>(
          `/api/clients/${slug}/signals`
        );
        return { data, isMock: false };
      } catch {
        return { data: { signals: mockSignalsExtended, accounts: mockDiscoveredAccounts }, isMock: true };
      }
    },
  });
}
