import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/api/client";
import type { DateRange } from "./useDateRange";

function qs(range: DateRange) {
  return `?startDate=${range.startDate}&endDate=${range.endDate}`;
}

// Google Ad Groups
export interface AdGroup {
  id: string;
  name: string;
  status: string;
  type?: string;
  metrics: {
    impressions: number;
    clicks: number;
    cost: number;
    conversions: number;
    ctr: number;
    cpc: number;
  };
}

export function useAdGroups(slug: string, campaignId: string | null, range: DateRange) {
  return useQuery({
    queryKey: ["adgroups", slug, campaignId, range],
    queryFn: () =>
      apiFetch<{ campaignId: string; adGroups: AdGroup[] }>(
        `/api/campaigns/${slug}/google/${campaignId}/adgroups${qs(range)}`
      ),
    enabled: !!campaignId,
  });
}

// Google Ads (creatives)
export interface GoogleAd {
  id: string;
  name?: string;
  type: string;
  status: string;
  headlines?: string[];
  descriptions?: string[];
  finalUrls?: string[];
  metrics: {
    impressions: number;
    clicks: number;
    cost: number;
    conversions: number;
    ctr: number;
    cpc: number;
  };
}

export function useAds(slug: string, campaignId: string | null, adGroupId: string | null, range: DateRange) {
  return useQuery({
    queryKey: ["ads", slug, campaignId, adGroupId, range],
    queryFn: () =>
      apiFetch<{ adGroupId: string; ads: GoogleAd[] }>(
        `/api/campaigns/${slug}/google/${campaignId}/adgroups/${adGroupId}/ads${qs(range)}`
      ),
    enabled: !!campaignId && !!adGroupId,
  });
}

// Google Keywords
export interface Keyword {
  id: string;
  text: string;
  matchType: string;
  status: string;
  metrics: {
    impressions: number;
    clicks: number;
    cost: number;
    conversions: number;
    ctr: number;
    cpc: number;
    qualityScore?: number;
  };
}

export function useKeywords(slug: string, campaignId: string | null, adGroupId: string | null, range: DateRange) {
  return useQuery({
    queryKey: ["keywords", slug, campaignId, adGroupId, range],
    queryFn: () =>
      apiFetch<{ adGroupId: string; keywords: Keyword[] }>(
        `/api/campaigns/${slug}/google/${campaignId}/adgroups/${adGroupId}/keywords${qs(range)}`
      ),
    enabled: !!campaignId && !!adGroupId,
  });
}

// LinkedIn Creatives
export interface LinkedInCreative {
  id: string;
  content?: string;
  status?: string;
  type?: string;
  [key: string]: unknown;
}

export function useLinkedInCreatives(slug: string, campaignId: string | null) {
  return useQuery({
    queryKey: ["linkedin-creatives", slug, campaignId],
    queryFn: () =>
      apiFetch<{ campaignId: string; creatives: LinkedInCreative[] }>(
        `/api/campaigns/${slug}/linkedin/${campaignId}/creatives`
      ),
    enabled: !!campaignId,
  });
}
