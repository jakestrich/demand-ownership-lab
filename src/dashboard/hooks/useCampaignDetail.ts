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
import { apiFetch } from "../api/client";

type CampaignDetailData = {
  campaign: Campaign;
  dailyData: CampaignDailyData[];
  keywords: KeywordData[];
  searchTerms: SearchTermData[];
  adChanges: AdChange[];
};

export function useCampaignDetail(slug: string, campaignId: string) {
  return useQuery<{ data: CampaignDetailData | null; isMock: boolean }>({
    queryKey: ["campaign-detail", slug, campaignId],
    queryFn: async () => {
      try {
        const data = await apiFetch<CampaignDetailData>(
          `/api/clients/${slug}/campaigns/${campaignId}`
        );
        return { data, isMock: false };
      } catch {
        const campaign = getMockCampaignById(campaignId);
        if (!campaign) return { data: null, isMock: true };
        return {
          data: {
            campaign,
            dailyData: getMockCampaignDailyData(campaignId),
            keywords: getMockKeywords(campaignId),
            searchTerms: getMockSearchTerms(campaignId),
            adChanges: getMockAdChanges(campaignId),
          },
          isMock: true,
        };
      }
    },
  });
}
