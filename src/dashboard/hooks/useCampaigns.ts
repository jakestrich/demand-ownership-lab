import { useQuery } from "@tanstack/react-query";
import type { Campaign, DateRange } from "../types/dashboard";
import { mockCampaignsExpanded } from "../mocks/campaignDetailMocks";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

async function fetchCampaigns(slug: string, dateRange: DateRange): Promise<Campaign[]> {
  if (API_BASE_URL) {
    const token = localStorage.getItem("auth_token");
    const res = await fetch(
      `${API_BASE_URL}/api/clients/${slug}/campaigns?start_date=${dateRange.start_date}&end_date=${dateRange.end_date}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    if (res.ok) return res.json();
  }
  await new Promise((r) => setTimeout(r, 600));
  return mockCampaignsExpanded;
}

export function useCampaigns(slug: string, dateRange: DateRange) {
  return useQuery<Campaign[]>({
    queryKey: ["campaigns", slug, dateRange],
    queryFn: () => fetchCampaigns(slug, dateRange),
  });
}
