import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/api/client";

export interface GoogleCampaign {
  id: string;
  name: string;
  status: string;
  channelType?: string;
  metrics: {
    impressions: number;
    clicks: number;
    cost: number;
    conversions: number;
    ctr: number;
    cpc: number;
  };
}

export interface LinkedInCampaign {
  id: string;
  name: string;
  status: string;
  type?: string;
  metrics: {
    impressions: number;
    clicks: number;
    costInLocalCurrency: number;
    costInUsd: number;
  };
}

export interface CampaignsResponse {
  slug: string;
  google?: { customerId: string; campaigns: GoogleCampaign[] };
  linkedin?: { adAccountId: string; campaigns: LinkedInCampaign[] };
}

export function useCampaigns(slug: string) {
  return useQuery<CampaignsResponse>({
    queryKey: ["campaigns", slug],
    queryFn: () => apiFetch<CampaignsResponse>(`/api/campaigns/${slug}`),
  });
}

export function useGoogleCampaigns(slug: string) {
  return useQuery({
    queryKey: ["campaigns", slug, "google"],
    queryFn: () => apiFetch<{ customerId: string; campaigns: GoogleCampaign[] }>(`/api/campaigns/${slug}/google`),
  });
}

export function useLinkedInCampaigns(slug: string) {
  return useQuery({
    queryKey: ["campaigns", slug, "linkedin"],
    queryFn: () => apiFetch<{ adAccountId: string; campaigns: LinkedInCampaign[] }>(`/api/campaigns/${slug}/linkedin`),
  });
}
