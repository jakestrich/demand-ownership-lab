import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/dashboard/api/client";

export interface IntegrationInfo {
  connected: boolean;
  account_id?: string;
  account_name?: string;
  connected_at?: string;
}

export interface IntegrationStatusMap {
  google_ads: IntegrationInfo;
  linkedin: IntegrationInfo;
  hubspot: IntegrationInfo;
}

export function useIntegrationStatus(clientSlug: string) {
  return useQuery<IntegrationStatusMap>({
    queryKey: ["integrations", clientSlug],
    queryFn: async () => {
      return apiFetch<IntegrationStatusMap>(`/api/clients/${clientSlug}/integrations/status`);
    },
    enabled: !!clientSlug,
    retry: 1,
    staleTime: 30 * 1000,
  });
}
