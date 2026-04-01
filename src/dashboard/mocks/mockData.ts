import type {
  Client,
  OverviewData,
  Campaign,
  SignalEvent,
  Recommendation,
  CampaignPerformancePoint,
} from "../types/dashboard";

export const mockClients: Client[] = [
  { id: "1", name: "Labbit", slug: "labbit", industry: "Life Sciences" },
  { id: "2", name: "Albert Invent", slug: "albert-invent", industry: "Materials Science" },
  { id: "3", name: "Artos AI", slug: "artos-ai", industry: "AI / Biotech" },
  { id: "4", name: "Service Insight", slug: "service-insight", industry: "SaaS" },
];

const generateChartData = (): CampaignPerformancePoint[] => {
  const data: CampaignPerformancePoint[] = [];
  const now = new Date();
  for (let i = 29; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const spend = 800 + Math.random() * 600;
    const clicks = 40 + Math.floor(Math.random() * 80);
    const conversions = 2 + Math.floor(Math.random() * 8);
    data.push({
      date: date.toISOString().split("T")[0],
      spend: Math.round(spend),
      conversions,
      cpc: parseFloat((spend / clicks).toFixed(2)),
      ctr: parseFloat(((clicks / (clicks * 20 + 1000)) * 100).toFixed(2)),
    });
  }
  return data;
};

const mockCampaigns: Campaign[] = [
  { id: "c1", name: "CAR-T Therapy Awareness", platform: "google", status: "active", budget: 150, spend: 3842, impressions: 124500, clicks: 2890, conversions: 34, cpa: 113, ctr: 2.32, quality_score: 8 },
  { id: "c2", name: "Lab Director Outreach", platform: "linkedin", status: "active", budget: 200, spend: 5120, impressions: 89200, clicks: 1560, conversions: 22, cpa: 233, ctr: 1.75 },
  { id: "c3", name: "CRISPR Research Tools", platform: "google", status: "active", budget: 100, spend: 2410, impressions: 67800, clicks: 1890, conversions: 18, cpa: 134, ctr: 2.79, quality_score: 7 },
  { id: "c4", name: "Oncology KOL Engagement", platform: "linkedin", status: "paused", budget: 175, spend: 1890, impressions: 45200, clicks: 780, conversions: 8, cpa: 236, ctr: 1.73 },
  { id: "c5", name: "Flow Cytometry Demo Requests", platform: "google", status: "active", budget: 120, spend: 2950, impressions: 92100, clicks: 2340, conversions: 28, cpa: 105, ctr: 2.54, quality_score: 9 },
];

const mockSignals: SignalEvent[] = [
  { id: "s1", source: "openFDA", event_type: "Drug Approval", company_name: "Vertex Pharmaceuticals", domain: "vrtx.com", summary: "FDA grants accelerated approval for new CFTR modulator targeting rare CF mutations in pediatric patients.", date: "2026-03-28", relevance_score: 92, url: "https://www.fda.gov/drugs" },
  { id: "s2", source: "ClinicalTrials", event_type: "Phase 3 Start", company_name: "Regeneron", domain: "regeneron.com", summary: "Phase 3 trial initiated for next-gen bispecific antibody in metastatic colorectal cancer.", date: "2026-03-27", relevance_score: 85, url: "https://clinicaltrials.gov" },
  { id: "s3", source: "SEC EDGAR", event_type: "Funding Round", company_name: "Arcellx", domain: "arcellx.com", summary: "$280M Series D funding secured to advance autologous CAR-T pipeline and expand manufacturing.", date: "2026-03-26", relevance_score: 78, url: "https://sec.gov/edgar" },
  { id: "s4", source: "PubMed", event_type: "Publication", company_name: "Illumina", domain: "illumina.com", summary: "Landmark study published demonstrating 99.8% accuracy in whole-genome sequencing for prenatal diagnostics.", date: "2026-03-25", relevance_score: 71, url: "https://pubmed.ncbi.nlm.nih.gov" },
  { id: "s5", source: "Competitor", event_type: "Product Launch", company_name: "10x Genomics", domain: "10xgenomics.com", summary: "10x Genomics announces Chromium GEM-X platform with 40% cost reduction for single-cell analysis.", date: "2026-03-24", relevance_score: 88, url: "https://10xgenomics.com" },
  { id: "s6", source: "PDUFA", event_type: "PDUFA Date", company_name: "BioMarin", domain: "biomarin.com", summary: "PDUFA action date set for April 15 for vosoritide supplemental NDA in achondroplasia.", date: "2026-03-23", relevance_score: 65, url: "https://fda.gov" },
];

const mockRecommendations: Recommendation[] = [
  { id: "r1", rule_name: "High CPA Alert", suggested_action: "Reduce bid by 15% on 'Oncology KOL Engagement' — CPA is 2.1x target.", priority: "high", campaign_name: "Oncology KOL Engagement", status: "pending" },
  { id: "r2", rule_name: "Budget Pacing", suggested_action: "Increase daily budget to $180 on 'Flow Cytometry Demo Requests' — on track to exhaust by mid-month.", priority: "medium", campaign_name: "Flow Cytometry Demo Requests", status: "pending" },
  { id: "r3", rule_name: "Quality Score Drop", suggested_action: "Review ad copy relevance for 'CRISPR Research Tools' — quality score dropped from 9 to 7.", priority: "medium", campaign_name: "CRISPR Research Tools", status: "pending" },
  { id: "r4", rule_name: "Negative Keyword", suggested_action: "Add 'free' as negative keyword on 'CAR-T Therapy Awareness' — 12% of clicks from non-commercial intent.", priority: "low", campaign_name: "CAR-T Therapy Awareness", status: "pending" },
];

export const mockOverviewData: OverviewData = {
  kpis: {
    total_spend: 16212,
    spend_change: 8.3,
    conversions: 110,
    conversions_change: 12.5,
    pipeline_value: 1240000,
    pipeline_change: -3.2,
    active_signals: 24,
    signals_change: 41.2,
  },
  performance_chart: generateChartData(),
  top_campaigns: mockCampaigns,
  recent_signals: mockSignals,
  recommendations: mockRecommendations,
};
