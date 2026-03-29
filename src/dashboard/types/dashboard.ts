// Client Intelligence Dashboard Types

export interface Client {
  id: string;
  name: string;
  slug: string;
  industry: string;
  logo_url?: string;
}

export interface KPIData {
  total_spend: number;
  spend_change: number;
  conversions: number;
  conversions_change: number;
  pipeline_value: number;
  pipeline_change: number;
  active_signals: number;
  signals_change: number;
}

export interface CampaignPerformancePoint {
  date: string;
  spend: number;
  conversions: number;
  cpc: number;
  ctr: number;
}

export interface Campaign {
  id: string;
  name: string;
  platform: "google" | "linkedin";
  status: "active" | "paused";
  budget: number;
  spend: number;
  impressions: number;
  clicks: number;
  conversions: number;
  cpa: number;
  ctr: number;
  quality_score?: number;
}

export interface SignalEvent {
  id: string;
  source: string;
  event_type: string;
  company_name: string;
  domain: string;
  summary: string;
  date: string;
  relevance_score: number;
  url: string;
  raw_data?: Record<string, unknown>;
}

export interface Recommendation {
  id: string;
  rule_name: string;
  suggested_action: string;
  priority: "high" | "medium" | "low";
  campaign_name?: string;
  status: "pending" | "approved" | "dismissed";
}

export interface OverviewData {
  kpis: KPIData;
  performance_chart: CampaignPerformancePoint[];
  top_campaigns: Campaign[];
  recent_signals: SignalEvent[];
  recommendations: Recommendation[];
}

export interface Deal {
  id: string;
  name: string;
  amount: number;
  company: string;
  owner: string;
  stage: string;
  days_in_stage: number;
  ai_score: number;
  ai_tier: "PURSUE" | "EVALUATE" | "DEPRIORITIZE";
}

export interface Contact {
  id: string;
  name: string;
  email: string;
  company: string;
  title: string;
  lifecycle_stage: string;
  lead_source: string;
  last_activity: string;
}

export interface AdChange {
  id: string;
  platform: string;
  campaign_name: string;
  change_type: string;
  old_value: string;
  new_value: string;
  reason: string;
  status: "pending" | "approved" | "applied" | "failed" | "rolled_back";
  requested_by: string;
  requested_at: string;
  applied_at?: string;
}

export interface DateRange {
  start_date: string;
  end_date: string;
}
