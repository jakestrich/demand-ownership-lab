import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/api/client";

function dateParams(s?: string, e?: string) {
  const p = new URLSearchParams();
  if (s) p.set("startDate", s);
  if (e) p.set("endDate", e);
  const q = p.toString();
  return q ? `?${q}` : "";
}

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

export function useCampaigns(slug: string, startDate?: string, endDate?: string) {
  return useQuery<CampaignsResponse>({
    queryKey: ["campaigns", slug, startDate, endDate],
    queryFn: () => apiFetch<CampaignsResponse>(`/api/campaigns/${slug}${dateParams(startDate, endDate)}`),
  });
}

export function useGoogleCampaigns(slug: string, startDate?: string, endDate?: string) {
  return useQuery({
    queryKey: ["campaigns", slug, "google", startDate, endDate],
    queryFn: () => apiFetch<{ customerId: string; campaigns: GoogleCampaign[] }>(`/api/campaigns/${slug}/google${dateParams(startDate, endDate)}`),
  });
}

export function useLinkedInCampaigns(slug: string, startDate?: string, endDate?: string) {
  return useQuery({
    queryKey: ["campaigns", slug, "linkedin", startDate, endDate],
    queryFn: () => apiFetch<{ adAccountId: string; campaigns: LinkedInCampaign[] }>(`/api/campaigns/${slug}/linkedin${dateParams(startDate, endDate)}`),
  });
}
