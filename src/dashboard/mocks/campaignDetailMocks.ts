import type { Campaign, AdChange } from "../types/dashboard";

export interface KeywordData {
  id: string;
  keyword: string;
  match_type: "exact" | "phrase" | "broad";
  quality_score: number;
  spend: number;
  impressions: number;
  clicks: number;
  conversions: number;
  cpc: number;
}

export interface SearchTermData {
  id: string;
  search_term: string;
  matched_keyword: string;
  spend: number;
  impressions: number;
  clicks: number;
  conversions: number;
}

export interface CampaignDailyData {
  date: string;
  spend: number;
  conversions: number;
  cpc: number;
  ctr: number;
}

export const mockCampaignsExpanded: Campaign[] = [
  // Google Ads campaigns
  { id: "c1", name: "LIMS Demo Requests - Search", platform: "google", status: "active", budget: 150, spend: 3842, impressions: 124500, clicks: 2890, conversions: 34, cpa: 113, ctr: 2.32, quality_score: 8 },
  { id: "c2", name: "Flow Cytometry Solutions - Display", platform: "google", status: "active", budget: 100, spend: 2410, impressions: 267800, clicks: 1890, conversions: 18, cpa: 134, ctr: 0.71, quality_score: 7 },
  { id: "c3", name: "Competitor Conquest - LabVantage", platform: "google", status: "active", budget: 120, spend: 2950, impressions: 92100, clicks: 2340, conversions: 28, cpa: 105, ctr: 2.54, quality_score: 9 },
  { id: "c4", name: "CAR-T Therapy Awareness - YouTube", platform: "google", status: "paused", budget: 200, spend: 1890, impressions: 345200, clicks: 4780, conversions: 8, cpa: 236, ctr: 1.38, quality_score: 6 },
  { id: "c5", name: "NGS Platform Comparison - Search", platform: "google", status: "active", budget: 175, spend: 4120, impressions: 108300, clicks: 3210, conversions: 42, cpa: 98, ctr: 2.96, quality_score: 8 },
  { id: "c6", name: "Clinical Trial Recruitment - Search", platform: "google", status: "active", budget: 250, spend: 6230, impressions: 189400, clicks: 4890, conversions: 56, cpa: 111, ctr: 2.58, quality_score: 7 },
  { id: "c7", name: "Biomarker Discovery - Display", platform: "google", status: "paused", budget: 80, spend: 1240, impressions: 198700, clicks: 1120, conversions: 6, cpa: 207, ctr: 0.56, quality_score: 5 },
  { id: "c8", name: "Lab Equipment Brand - YouTube", platform: "google", status: "active", budget: 300, spend: 5890, impressions: 512000, clicks: 7230, conversions: 22, cpa: 268, ctr: 1.41, quality_score: 7 },
  // LinkedIn campaigns
  { id: "c9", name: "Lab Director Targeting - Sponsored", platform: "linkedin", status: "active", budget: 200, spend: 5120, impressions: 89200, clicks: 1560, conversions: 22, cpa: 233, ctr: 1.75 },
  { id: "c10", name: "VP R&D Outreach - Message Ads", platform: "linkedin", status: "active", budget: 180, spend: 4380, impressions: 45600, clicks: 890, conversions: 14, cpa: 313, ctr: 1.95 },
  { id: "c11", name: "Oncology KOL Engagement - Sponsored", platform: "linkedin", status: "paused", budget: 150, spend: 2890, impressions: 67300, clicks: 1230, conversions: 10, cpa: 289, ctr: 1.83 },
  { id: "c12", name: "Pharma CTO Content - Sponsored", platform: "linkedin", status: "active", budget: 160, spend: 3760, impressions: 78900, clicks: 1450, conversions: 18, cpa: 209, ctr: 1.84 },
];

function generateDailyData(campaignId: string): CampaignDailyData[] {
  const data: CampaignDailyData[] = [];
  const now = new Date();
  const seed = campaignId.charCodeAt(1);
  for (let i = 29; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const base = 60 + (seed * 13) % 200;
    const spend = base + Math.sin(i * 0.5 + seed) * 40 + Math.random() * 30;
    const clicks = Math.max(10, Math.floor(spend / (3 + Math.random() * 5)));
    const conversions = Math.max(0, Math.floor(clicks * (0.01 + Math.random() * 0.04)));
    data.push({
      date: date.toISOString().split("T")[0],
      spend: Math.round(spend),
      conversions,
      cpc: parseFloat((spend / Math.max(clicks, 1)).toFixed(2)),
      ctr: parseFloat(((clicks / (clicks * 18 + 800)) * 100).toFixed(2)),
    });
  }
  return data;
}

const biotechKeywords: Record<string, KeywordData[]> = {
  c1: [
    { id: "k1", keyword: "lims software", match_type: "exact", quality_score: 9, spend: 890, impressions: 24500, clicks: 620, conversions: 8, cpc: 1.44 },
    { id: "k2", keyword: "laboratory information management system", match_type: "phrase", quality_score: 8, spend: 720, impressions: 18200, clicks: 480, conversions: 6, cpc: 1.50 },
    { id: "k3", keyword: "lims demo", match_type: "exact", quality_score: 9, spend: 560, impressions: 12800, clicks: 390, conversions: 5, cpc: 1.44 },
    { id: "k4", keyword: "best lims for biotech", match_type: "phrase", quality_score: 7, spend: 480, impressions: 15600, clicks: 310, conversions: 4, cpc: 1.55 },
    { id: "k5", keyword: "lims pricing", match_type: "broad", quality_score: 6, spend: 340, impressions: 21400, clicks: 280, conversions: 3, cpc: 1.21 },
    { id: "k6", keyword: "cloud lims solution", match_type: "phrase", quality_score: 8, spend: 310, impressions: 9800, clicks: 240, conversions: 3, cpc: 1.29 },
    { id: "k7", keyword: "lab data management software", match_type: "broad", quality_score: 7, spend: 290, impressions: 13200, clicks: 320, conversions: 3, cpc: 0.91 },
    { id: "k8", keyword: "lims system comparison", match_type: "phrase", quality_score: 8, spend: 252, impressions: 8900, clicks: 250, conversions: 2, cpc: 1.01 },
  ],
};

const biotechSearchTerms: Record<string, SearchTermData[]> = {
  c1: [
    { id: "st1", search_term: "best lims software for biotech", matched_keyword: "lims software", spend: 180, impressions: 4200, clicks: 120, conversions: 2 },
    { id: "st2", search_term: "laboratory information management system pricing", matched_keyword: "lims pricing", spend: 160, impressions: 3800, clicks: 95, conversions: 1 },
    { id: "st3", search_term: "cloud based lims demo", matched_keyword: "lims demo", spend: 145, impressions: 2900, clicks: 88, conversions: 2 },
    { id: "st4", search_term: "lims software comparison 2026", matched_keyword: "lims system comparison", spend: 130, impressions: 3100, clicks: 76, conversions: 1 },
    { id: "st5", search_term: "what is a lims system", matched_keyword: "laboratory information management system", spend: 120, impressions: 5600, clicks: 145, conversions: 0 },
    { id: "st6", search_term: "lims for pharmaceutical companies", matched_keyword: "lims software", spend: 110, impressions: 2400, clicks: 68, conversions: 1 },
    { id: "st7", search_term: "free lims software", matched_keyword: "lims software", spend: 95, impressions: 4800, clicks: 210, conversions: 0 },
    { id: "st8", search_term: "lab management system for small biotech", matched_keyword: "lab data management software", spend: 88, impressions: 1900, clicks: 52, conversions: 1 },
    { id: "st9", search_term: "lims vs eln", matched_keyword: "lims system comparison", spend: 76, impressions: 2100, clicks: 44, conversions: 0 },
    { id: "st10", search_term: "lims implementation consulting", matched_keyword: "cloud lims solution", spend: 72, impressions: 1600, clicks: 38, conversions: 1 },
    { id: "st11", search_term: "saas lims platform", matched_keyword: "cloud lims solution", spend: 65, impressions: 1400, clicks: 34, conversions: 0 },
    { id: "st12", search_term: "lims software reviews", matched_keyword: "best lims for biotech", spend: 58, impressions: 2300, clicks: 62, conversions: 0 },
    { id: "st13", search_term: "genomics lims requirements", matched_keyword: "lab data management software", spend: 52, impressions: 980, clicks: 28, conversions: 1 },
    { id: "st14", search_term: "lims vendor comparison chart", matched_keyword: "lims system comparison", spend: 45, impressions: 1200, clicks: 32, conversions: 0 },
    { id: "st15", search_term: "biotech laboratory software solutions", matched_keyword: "lims software", spend: 42, impressions: 1100, clicks: 26, conversions: 0 },
    { id: "st16", search_term: "lims integration with ehr", matched_keyword: "laboratory information management system", spend: 38, impressions: 800, clicks: 22, conversions: 0 },
  ],
};

const mockAdChanges: Record<string, AdChange[]> = {
  c1: [
    { id: "ac1", platform: "google", campaign_name: "LIMS Demo Requests - Search", change_type: "budget", old_value: "$120/day", new_value: "$150/day", reason: "Strong conversion rate, increasing budget to capture more volume", status: "applied", requested_by: "Sarah Chen", requested_at: "2026-03-20T10:30:00Z", applied_at: "2026-03-20T11:00:00Z" },
    { id: "ac2", platform: "google", campaign_name: "LIMS Demo Requests - Search", change_type: "negative_keyword", old_value: "—", new_value: "free (broad)", reason: "12% of clicks from non-commercial intent queries", status: "applied", requested_by: "Growth Bio AI", requested_at: "2026-03-18T14:00:00Z", applied_at: "2026-03-18T14:15:00Z" },
    { id: "ac3", platform: "google", campaign_name: "LIMS Demo Requests - Search", change_type: "bid", old_value: "Max CPC $4.20", new_value: "Max CPC $3.80", reason: "CPA trending above target, reducing bid to improve efficiency", status: "pending", requested_by: "Growth Bio AI", requested_at: "2026-03-28T09:00:00Z" },
  ],
};

export function getMockCampaignById(id: string): Campaign | undefined {
  return mockCampaignsExpanded.find((c) => c.id === id);
}

export function getMockCampaignDailyData(id: string): CampaignDailyData[] {
  return generateDailyData(id);
}

export function getMockKeywords(id: string): KeywordData[] {
  return biotechKeywords[id] || biotechKeywords.c1!;
}

export function getMockSearchTerms(id: string): SearchTermData[] {
  return biotechSearchTerms[id] || biotechSearchTerms.c1!;
}

export function getMockAdChanges(id: string): AdChange[] {
  return mockAdChanges[id] || mockAdChanges.c1!;
}
