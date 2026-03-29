import { useQuery } from "@tanstack/react-query";
import type { Campaign } from "../types/dashboard";
import {
  getMockCampaignById,
  getMockCampaignDailyData,
  getMockKeywords,
  getMockSearchTerms,
  getMockAdChanges,
  type CampaignDailyData,
  type KeywordData,
  type SearchTermData,
} from "../mocks/campaignDetailMocks";
import type { AdChange } from "../types/dashboard";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export function useCampaignDetail(slug: string, campaignId: string) {
  return useQuery<{
    campaign: Campaign;
    dailyData: CampaignDailyData[];
    keywords: KeywordData[];
    searchTerms: SearchTermData[];
    adChanges: AdChange[];
  } | null>({
    queryKey: ["campaign-detail", slug, campaignId],
    queryFn: async () => {
      if (API_BASE_URL) {
        const token = localStorage.getItem("auth_token");
        const res = await fetch(
          `${API_BASE_URL}/api/clients/${slug}/campaigns/${campaignId}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (res.ok) return res.json();
      }
      await new Promise((r) => setTimeout(r, 500));
      const campaign = getMockCampaignById(campaignId);
      if (!campaign) return null;
      return {
        campaign,
        dailyData: getMockCampaignDailyData(campaignId),
        keywords: getMockKeywords(campaignId),
        searchTerms: getMockSearchTerms(campaignId),
        adChanges: getMockAdChanges(campaignId),
      };
    },
  });
}
