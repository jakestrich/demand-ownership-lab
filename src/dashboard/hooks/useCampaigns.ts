import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/api/client";
import type { DateRange } from "./useDateRange";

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

function qs(range?: DateRange) {
  if (!range) return "";
  return `?startDate=${range.startDate}&endDate=${range.endDate}`;
}

export function useCampaigns(slug: string, range?: DateRange) {
  return useQuery<CampaignsResponse>({
    queryKey: ["campaigns", slug, range],
    queryFn: () => apiFetch<CampaignsResponse>(`/api/campaigns/${slug}${qs(range)}`),
  });
}

export function useGoogleCampaigns(slug: string, range?: DateRange) {
  return useQuery({
    queryKey: ["campaigns", slug, "google", range],
    queryFn: () => apiFetch<{ customerId: string; campaigns: GoogleCampaign[] }>(`/api/campaigns/${slug}/google${qs(range)}`),
  });
}

export function useLinkedInCampaigns(slug: string, range?: DateRange) {
  return useQuery({
    queryKey: ["campaigns", slug, "linkedin", range],
    queryFn: () => apiFetch<{ adAccountId: string; campaigns: LinkedInCampaign[] }>(`/api/campaigns/${slug}/linkedin${qs(range)}`),
  });
}
