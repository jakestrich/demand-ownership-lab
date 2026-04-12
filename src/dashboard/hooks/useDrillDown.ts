import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/api/client";

function dateParams(s?: string, e?: string) {
  const p = new URLSearchParams();
  if (s) p.set("startDate", s);
  if (e) p.set("endDate", e);
  const q = p.toString();
  return q ? `?${q}` : "";
}

export interface AdGroup {
  id: string;
  name: string;
  status: string;
  type?: string;
  metrics: { impressions: number; clicks: number; cost: number; conversions: number; ctr: number; cpc: number };
}

export interface Ad {
  id: string;
  name?: string;
  type: string;
  status: string;
  headlines?: string[];
  descriptions?: string[];
  finalUrls?: string[];
  metrics: { impressions: number; clicks: number; cost: number; conversions: number; ctr: number; cpc: number };
}

export interface Keyword {
  id: string;
  text: string;
  matchType: string;
  status: string;
  metrics: { impressions: number; clicks: number; cost: number; conversions: number; ctr: number; cpc: number; qualityScore?: number };
}

export interface LinkedInCreative {
  id: string;
  content?: string;
  status?: string;
  metrics?: Record<string, number>;
}

export function useAdGroups(slug: string, campaignId: string | null, startDate?: string, endDate?: string) {
  return useQuery<{ campaignId: string; adGroups: AdGroup[] }>({
    queryKey: ["adgroups", slug, campaignId, startDate, endDate],
    queryFn: () => apiFetch(`/api/campaigns/${slug}/google/${campaignId}/adgroups${dateParams(startDate, endDate)}`),
    enabled: !!campaignId,
  });
}

export function useAds(slug: string, campaignId: string | null, adGroupId: string | null, startDate?: string, endDate?: string) {
  return useQuery<{ adGroupId: string; ads: Ad[] }>({
    queryKey: ["ads", slug, campaignId, adGroupId, startDate, endDate],
    queryFn: () => apiFetch(`/api/campaigns/${slug}/google/${campaignId}/adgroups/${adGroupId}/ads${dateParams(startDate, endDate)}`),
    enabled: !!campaignId && !!adGroupId,
  });
}

export function useKeywords(slug: string, campaignId: string | null, adGroupId: string | null, startDate?: string, endDate?: string) {
  return useQuery<{ adGroupId: string; keywords: Keyword[] }>({
    queryKey: ["keywords", slug, campaignId, adGroupId, startDate, endDate],
    queryFn: () => apiFetch(`/api/campaigns/${slug}/google/${campaignId}/adgroups/${adGroupId}/keywords${dateParams(startDate, endDate)}`),
    enabled: !!campaignId && !!adGroupId,
  });
}

export function useLinkedInCreatives(slug: string, campaignId: string | null) {
  return useQuery<{ campaignId: string; creatives: LinkedInCreative[] }>({
    queryKey: ["li-creatives", slug, campaignId],
    queryFn: () => apiFetch(`/api/campaigns/${slug}/linkedin/${campaignId}/creatives`),
    enabled: !!campaignId,
  });
}
