// Admin panel mock data

export interface AdminClient {
  id: string;
  name: string;
  slug: string;
  industry: string;
  integrations: { google_ads: boolean; linkedin: boolean; hubspot: boolean };
  active_collectors: number;
  last_sync: string;
  total_spend: number;
  pipeline_value: number;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  clients: { name: string; role: "admin" | "editor" | "viewer" }[];
  last_login: string;
  status: "active" | "invited" | "disabled";
  is_super_admin?: boolean;
}

export interface CollectorStatus {
  id: string;
  name: string;
  last_run: string;
  next_run: string;
  events_24h: number;
  errors_24h: number;
  status: "running" | "idle" | "error";
}

export interface SyncStatus {
  id: string;
  client_name: string;
  sync_type: "HubSpot" | "PPC Engine";
  last_run: string;
  status: "success" | "error" | "running";
}

export const mockAdminClients: AdminClient[] = [
  { id: "1", name: "Labbit", slug: "labbit", industry: "Lab Informatics", integrations: { google_ads: true, linkedin: true, hubspot: true }, active_collectors: 10, last_sync: "2026-03-31T08:12:00Z", total_spend: 18400, pipeline_value: 245000 },
  { id: "2", name: "Artos AI", slug: "artos-ai", industry: "AI / Drug Discovery", integrations: { google_ads: true, linkedin: false, hubspot: true }, active_collectors: 8, last_sync: "2026-03-31T07:45:00Z", total_spend: 12300, pipeline_value: 128000 },
  { id: "3", name: "Service Insight", slug: "service-insight", industry: "Field Service Software", integrations: { google_ads: true, linkedin: true, hubspot: false }, active_collectors: 6, last_sync: "2026-03-31T06:30:00Z", total_spend: 9200, pipeline_value: 89000 },
  { id: "4", name: "Albert Invent", slug: "albert-invent", industry: "R&D Software", integrations: { google_ads: false, linkedin: true, hubspot: true }, active_collectors: 7, last_sync: "2026-03-30T22:15:00Z", total_spend: 7350, pipeline_value: 76000 },
];

export const mockAdminUsers: AdminUser[] = [
  { id: "u1", name: "Jake Strich", email: "jake@growthbio.com", clients: [{ name: "Labbit", role: "admin" }, { name: "Artos AI", role: "admin" }, { name: "Service Insight", role: "admin" }, { name: "Albert Invent", role: "admin" }], last_login: "2026-03-31T09:00:00Z", status: "active", is_super_admin: true },
  { id: "u2", name: "Ben Torres", email: "ben@growthbio.com", clients: [{ name: "Labbit", role: "editor" }, { name: "Service Insight", role: "editor" }], last_login: "2026-03-30T16:22:00Z", status: "active" },
  { id: "u3", name: "Dr. Sarah Chen", email: "sarah.chen@labbit.io", clients: [{ name: "Labbit", role: "viewer" }], last_login: "2026-03-29T11:05:00Z", status: "active" },
  { id: "u4", name: "Gavin", email: "gavin@albertinvent.com", clients: [{ name: "Albert Invent", role: "viewer" }], last_login: "2026-03-28T14:30:00Z", status: "active" },
  { id: "u5", name: "Mihikaa", email: "mihikaa@artos.ai", clients: [{ name: "Artos AI", role: "viewer" }], last_login: "2026-03-27T09:15:00Z", status: "invited" },
];

export const mockCollectors: CollectorStatus[] = [
  { id: "col1", name: "openFDA Drug Approvals", last_run: "2026-03-31T08:00:00Z", next_run: "2026-03-31T09:00:00Z", events_24h: 3, errors_24h: 0, status: "running" },
  { id: "col2", name: "ClinicalTrials.gov Monitor", last_run: "2026-03-31T07:30:00Z", next_run: "2026-03-31T13:30:00Z", events_24h: 12, errors_24h: 0, status: "idle" },
  { id: "col3", name: "SEC EDGAR Filings", last_run: "2026-03-31T06:00:00Z", next_run: "2026-03-31T18:00:00Z", events_24h: 5, errors_24h: 0, status: "idle" },
  { id: "col4", name: "PubMed Publications", last_run: "2026-03-31T04:00:00Z", next_run: "2026-04-01T04:00:00Z", events_24h: 28, errors_24h: 1, status: "idle" },
  { id: "col5", name: "Google Ads Sync", last_run: "2026-03-31T08:15:00Z", next_run: "2026-03-31T09:15:00Z", events_24h: 45, errors_24h: 0, status: "running" },
  { id: "col6", name: "LinkedIn Ads Sync", last_run: "2026-03-31T08:10:00Z", next_run: "2026-03-31T09:10:00Z", events_24h: 18, errors_24h: 0, status: "running" },
  { id: "col7", name: "HubSpot CRM Sync", last_run: "2026-03-31T07:00:00Z", next_run: "2026-03-31T13:00:00Z", events_24h: 62, errors_24h: 2, status: "idle" },
  { id: "col8", name: "Patent Monitor (USPTO)", last_run: "2026-03-30T22:00:00Z", next_run: "2026-03-31T22:00:00Z", events_24h: 7, errors_24h: 0, status: "idle" },
  { id: "col9", name: "Competitor Ad Intelligence", last_run: "2026-03-31T05:00:00Z", next_run: "2026-03-31T17:00:00Z", events_24h: 15, errors_24h: 0, status: "idle" },
  { id: "col10", name: "PDUFA Date Tracker", last_run: "2026-03-31T06:30:00Z", next_run: "2026-04-01T06:30:00Z", events_24h: 1, errors_24h: 0, status: "idle" },
  { id: "col11", name: "Crunchbase Funding", last_run: "2026-03-31T03:00:00Z", next_run: "2026-03-31T15:00:00Z", events_24h: 4, errors_24h: 0, status: "idle" },
  { id: "col12", name: "Google Auction Insights", last_run: "2026-03-31T07:45:00Z", next_run: "2026-03-31T19:45:00Z", events_24h: 8, errors_24h: 3, status: "error" },
];

export const mockSyncStatuses: SyncStatus[] = [
  { id: "s1", client_name: "Labbit", sync_type: "HubSpot", last_run: "2026-03-31T07:00:00Z", status: "success" },
  { id: "s2", client_name: "Labbit", sync_type: "PPC Engine", last_run: "2026-03-31T08:15:00Z", status: "success" },
  { id: "s3", client_name: "Artos AI", sync_type: "HubSpot", last_run: "2026-03-31T06:45:00Z", status: "success" },
  { id: "s4", client_name: "Artos AI", sync_type: "PPC Engine", last_run: "2026-03-31T07:50:00Z", status: "success" },
  { id: "s5", client_name: "Service Insight", sync_type: "HubSpot", last_run: "2026-03-30T22:00:00Z", status: "error" },
  { id: "s6", client_name: "Service Insight", sync_type: "PPC Engine", last_run: "2026-03-31T06:30:00Z", status: "success" },
  { id: "s7", client_name: "Albert Invent", sync_type: "HubSpot", last_run: "2026-03-31T05:15:00Z", status: "success" },
  { id: "s8", client_name: "Albert Invent", sync_type: "PPC Engine", last_run: "2026-03-30T22:15:00Z", status: "running" },
];

export const adminKPIs = {
  total_clients: 4,
  total_spend: 47250,
  total_pipeline: 538000,
  signals_this_week: 127,
};
