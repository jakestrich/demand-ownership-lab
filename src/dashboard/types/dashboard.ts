// Client Intelligence Dashboard Types

export interface Client {
  id: string;
  name: string;
  slug: string;
  industry: string;
  logo_url?: string;
  config?: Record<string, unknown>;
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

export interface DiscoveredAccount {
  id: string;
  company_name: string;
  domain: string;
  source: string;
  icp_score: number;
  status: "new" | "enriched" | "qualified" | "pushed_to_crm" | "disqualified";
}

export interface PartnerMetric {
  date: string;
  partner_name: string;
  channel: "linkedin" | "email";
  sequences_sent: number;
  replies: number;
  positive_replies: number;
  meetings_booked: number;
  response_rate: number;
}

export interface Competitor {
  name: string;
  domain: string;
  signal_count: number;
  latest_event: string;
  latest_event_date: string;
}

export interface AuctionInsightPoint {
  date: string;
  client: number;
  labvantage: number;
  labware: number;
  benchling: number;
  sapio: number;
}

export interface DealActivity {
  date: string;
  type: "call" | "email" | "meeting" | "note";
  description: string;
}

export interface DealDetail extends Deal {
  risk_flags: string[];
  recommended_next_steps: string;
  activities: DealActivity[];
}

export interface CollectorConfig {
  name: string;
  description: string;
  frequency: "hourly" | "daily" | "weekly";
  enabled: boolean;
}

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  role: "admin" | "editor" | "viewer";
  last_login: string;
}

export interface SignalContact {
  id: string;
  name: string;
  title: string;
  email: string;
  linkedin_url: string;
  icp_score: number;
}

export interface OutreachRequest {
  contact_ids: string[];
  method: "hubspot_sequence" | "linkedin_connection";
  message_template: string;
}

export interface BriefingSignal {
  title: string;
  source: string;
  relevance_score: number;
  summary: string;
}

export interface BriefingCampaignPerf {
  name: string;
  spend: number;
  conversions: number;
  spend_change: number;
  conversions_change: number;
}

export interface BriefingPipelineChanges {
  new_deals: { name: string; amount: number; company: string }[];
  stage_movements: { name: string; from: string; to: string }[];
  closed_won: { name: string; amount: number }[];
  closed_lost: { name: string; amount: number }[];
}

export interface BriefingCompetitiveMove {
  competitor: string;
  summary: string;
}

export interface BriefingAction {
  id: string;
  action: string;
  priority: "high" | "medium" | "low";
  status: "pending" | "completed";
}

export interface Briefing {
  id: string;
  week_start: string;
  week_end: string;
  generated_at: string;
  slack_delivered: boolean;
  top_signals: BriefingSignal[];
  campaign_performance: BriefingCampaignPerf[];
  pipeline_changes: BriefingPipelineChanges;
  competitive_moves: BriefingCompetitiveMove[];
  recommended_actions: BriefingAction[];
}
