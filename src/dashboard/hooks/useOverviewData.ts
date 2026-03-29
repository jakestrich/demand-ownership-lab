import { useQuery } from "@tanstack/react-query";
import type { OverviewData, DateRange } from "../types/dashboard";
import { mockOverviewData } from "../mocks/mockData";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

async function fetchOverviewData(slug: string, dateRange: DateRange): Promise<OverviewData> {
  if (API_BASE_URL) {
    const token = localStorage.getItem("auth_token");
    const res = await fetch(
      `${API_BASE_URL}/api/clients/${slug}/overview?start_date=${dateRange.start_date}&end_date=${dateRange.end_date}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    if (res.ok) return res.json();
  }
  // Fall back to mock data with simulated delay
  await new Promise((r) => setTimeout(r, 600));
  return mockOverviewData;
}

export function useOverviewData(slug: string, dateRange: DateRange) {
  return useQuery<OverviewData>({
    queryKey: ["overview", slug, dateRange],
    queryFn: () => fetchOverviewData(slug, dateRange),
  });
}
