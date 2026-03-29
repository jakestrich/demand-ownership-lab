import type {
  Deal,
  DealDetail,
  Contact,
  SignalEvent,
  DiscoveredAccount,
  Competitor,
  AuctionInsightPoint,
  PartnerMetric,
  AdChange,
  CollectorConfig,
  UserRecord,
} from "../types/dashboard";

// ── Pipeline: Deals ──
export const mockDeals: Deal[] = [
  { id: "d1", name: "LIMS Enterprise License", amount: 125000, company: "Acme Diagnostics", owner: "Jake Strich", stage: "Negotiation", days_in_stage: 8, ai_score: 82, ai_tier: "PURSUE" },
  { id: "d2", name: "Lab Informatics Suite", amount: 75000, company: "NovaBio Labs", owner: "Ben Torres", stage: "Proposal", days_in_stage: 14, ai_score: 68, ai_tier: "EVALUATE" },
  { id: "d3", name: "QC Module Expansion", amount: 35000, company: "Helix Therapeutics", owner: "Jake Strich", stage: "Discovery", days_in_stage: 5, ai_score: 91, ai_tier: "PURSUE" },
  { id: "d4", name: "Clinical Data Integration", amount: 95000, company: "Meridian Pharma", owner: "Ben Torres", stage: "Qualification", days_in_stage: 22, ai_score: 34, ai_tier: "DEPRIORITIZE" },
  { id: "d5", name: "Biobank Management Platform", amount: 55000, company: "Cascade Genomics", owner: "Jake Strich", stage: "Proposal", days_in_stage: 11, ai_score: 73, ai_tier: "EVALUATE" },
  { id: "d6", name: "ELN + LIMS Bundle", amount: 110000, company: "Apex Biosciences", owner: "Ben Torres", stage: "Closed Won", days_in_stage: 0, ai_score: 95, ai_tier: "PURSUE" },
  { id: "d7", name: "Stability Testing Module", amount: 28000, company: "Veridian Labs", owner: "Jake Strich", stage: "Closed Lost", days_in_stage: 0, ai_score: 25, ai_tier: "DEPRIORITIZE" },
  { id: "d8", name: "Regulatory Compliance Add-on", amount: 15000, company: "Northwind Bio", owner: "Ben Torres", stage: "Discovery", days_in_stage: 3, ai_score: 56, ai_tier: "EVALUATE" },
];

export const mockDealDetails: Record<string, DealDetail> = {
  d1: {
    ...mockDeals[0],
    risk_flags: ["Champion out of office until April 5", "Competing vendor in final round"],
    recommended_next_steps: "Schedule executive sponsor call before April 5. Prepare ROI comparison deck addressing competitor pricing concerns. Follow up on procurement timeline.",
    activities: [
      { date: "2026-03-28", type: "email", description: "Sent updated pricing proposal with volume discount" },
      { date: "2026-03-26", type: "call", description: "30-min call with VP IT to discuss integration requirements" },
      { date: "2026-03-24", type: "meeting", description: "On-site demo with 8 stakeholders — positive reception" },
      { date: "2026-03-22", type: "note", description: "Competitor LabWare submitted proposal at 15% lower price" },
      { date: "2026-03-20", type: "email", description: "Shared case study from similar diagnostics company" },
      { date: "2026-03-18", type: "call", description: "Discovery call with lab operations team" },
      { date: "2026-03-15", type: "meeting", description: "Initial requirements gathering session" },
      { date: "2026-03-12", type: "email", description: "Introduction email from SDR handoff" },
      { date: "2026-03-10", type: "note", description: "Lead scored 82 — routed to AE pipeline" },
      { date: "2026-03-08", type: "email", description: "Inbound demo request via Google Ads" },
    ],
  },
  d2: {
    ...mockDeals[1],
    risk_flags: ["No activity in 14 days", "Budget not confirmed"],
    recommended_next_steps: "Re-engage with value-add content. Send ROI calculator specific to their workflow. Consider offering pilot program.",
    activities: [
      { date: "2026-03-14", type: "email", description: "Follow-up on proposal — no response" },
      { date: "2026-03-10", type: "meeting", description: "Proposal presentation to department heads" },
      { date: "2026-03-05", type: "call", description: "Technical deep-dive with IT team" },
      { date: "2026-03-01", type: "email", description: "Sent proposal document" },
    ],
  },
  d3: {
    ...mockDeals[2],
    risk_flags: [],
    recommended_next_steps: "Move to proposal stage. Prepare custom demo environment. Schedule follow-up with procurement.",
    activities: [
      { date: "2026-03-28", type: "call", description: "Excellent discovery call — strong pain points identified" },
      { date: "2026-03-27", type: "email", description: "Shared product overview deck" },
      { date: "2026-03-25", type: "note", description: "High intent — requesting pricing within the week" },
    ],
  },
};

// ── Pipeline: Contacts ──
export const mockContacts: Contact[] = [
  { id: "ct1", name: "Dr. Sarah Chen", email: "s.chen@acmediag.com", company: "Acme Diagnostics", title: "VP Research & Development", lifecycle_stage: "SQL", lead_source: "Google Ads", last_activity: "2026-03-28" },
  { id: "ct2", name: "Michael Rivera", email: "m.rivera@novabio.com", company: "NovaBio Labs", title: "Lab Director", lifecycle_stage: "MQL", lead_source: "LinkedIn", last_activity: "2026-03-25" },
  { id: "ct3", name: "Jennifer Park", email: "j.park@helixthera.com", company: "Helix Therapeutics", title: "Head of Informatics", lifecycle_stage: "SQL", lead_source: "Webinar", last_activity: "2026-03-27" },
  { id: "ct4", name: "David Thompson", email: "d.thompson@meridianpharma.com", company: "Meridian Pharma", title: "Director of Quality", lifecycle_stage: "Lead", lead_source: "Content Download", last_activity: "2026-03-20" },
  { id: "ct5", name: "Dr. Lisa Wang", email: "l.wang@cascadegenomics.com", company: "Cascade Genomics", title: "Chief Scientific Officer", lifecycle_stage: "SQL", lead_source: "Referral", last_activity: "2026-03-26" },
  { id: "ct6", name: "Robert Kim", email: "r.kim@apexbio.com", company: "Apex Biosciences", title: "VP Operations", lifecycle_stage: "Customer", lead_source: "Google Ads", last_activity: "2026-03-28" },
  { id: "ct7", name: "Amanda Foster", email: "a.foster@veridianlabs.com", company: "Veridian Labs", title: "Lab Manager", lifecycle_stage: "Lead", lead_source: "Trade Show", last_activity: "2026-03-15" },
  { id: "ct8", name: "James Mitchell", email: "j.mitchell@northwindbio.com", company: "Northwind Bio", title: "Head of R&D", lifecycle_stage: "MQL", lead_source: "PubMed Ad", last_activity: "2026-03-24" },
  { id: "ct9", name: "Dr. Emily Zhang", email: "e.zhang@genesisdiag.com", company: "Genesis Diagnostics", title: "Director of Clinical Operations", lifecycle_stage: "SQL", lead_source: "LinkedIn", last_activity: "2026-03-22" },
  { id: "ct10", name: "Carlos Mendez", email: "c.mendez@biosphere.com", company: "BioSphere Analytics", title: "VP Engineering", lifecycle_stage: "MQL", lead_source: "Google Ads", last_activity: "2026-03-21" },
  { id: "ct11", name: "Patricia Nguyen", email: "p.nguyen@lumenbio.com", company: "Lumen Biosciences", title: "Quality Assurance Manager", lifecycle_stage: "Lead", lead_source: "Content Download", last_activity: "2026-03-18" },
  { id: "ct12", name: "Dr. Andrew Cole", email: "a.cole@precisionrx.com", company: "PrecisionRx Therapeutics", title: "Chief Technology Officer", lifecycle_stage: "Customer", lead_source: "Referral", last_activity: "2026-03-27" },
  { id: "ct13", name: "Samantha Brooks", email: "s.brooks@synthetabio.com", company: "Syntheta Bio", title: "Lab Automation Lead", lifecycle_stage: "Lead", lead_source: "Trade Show", last_activity: "2026-03-12" },
  { id: "ct14", name: "Kevin O'Brien", email: "k.obrien@clearviewdx.com", company: "ClearView Diagnostics", title: "Director of Informatics", lifecycle_stage: "MQL", lead_source: "Webinar", last_activity: "2026-03-23" },
  { id: "ct15", name: "Dr. Rachel Adams", email: "r.adams@neogenomics.com", company: "NeoGenomics", title: "VP Laboratory Operations", lifecycle_stage: "SQL", lead_source: "Google Ads", last_activity: "2026-03-26" },
];

// ── Signals: Extended ──
export const mockSignalsExtended: SignalEvent[] = [
  { id: "se1", source: "openFDA", event_type: "fda_approval", company_name: "Vertex Pharmaceuticals", domain: "vrtx.com", summary: "FDA grants accelerated approval for VX-548, a non-opioid pain treatment targeting Nav1.8 sodium channels for acute pain management.", date: "2026-03-28", relevance_score: 95, url: "https://www.fda.gov/drugs" },
  { id: "se2", source: "ClinicalTrials", event_type: "clinical_trial_update", company_name: "Regeneron", domain: "regeneron.com", summary: "Phase 3 LINVOSELTAMAB trial in relapsed/refractory multiple myeloma meets primary endpoint with 71% ORR.", date: "2026-03-27", relevance_score: 88, url: "https://clinicaltrials.gov" },
  { id: "se3", source: "PubMed", event_type: "publication", company_name: "Illumina", domain: "illumina.com", summary: "New publication in Nature Methods demonstrates 99.8% accuracy in cfDNA-based multi-cancer early detection using NovaSeq X Plus.", date: "2026-03-27", relevance_score: 82, url: "https://pubmed.ncbi.nlm.nih.gov" },
  { id: "se4", source: "SEC EDGAR", event_type: "sec_filing", company_name: "Arcellx", domain: "arcellx.com", summary: "10-K filing reveals $280M in cash reserves and plans to expand CAR-T manufacturing capacity by 3x in 2026.", date: "2026-03-26", relevance_score: 76, url: "https://sec.gov/edgar" },
  { id: "se5", source: "NIH RePORTER", event_type: "nih_grant", company_name: "Twist Bioscience", domain: "twistbioscience.com", summary: "Awarded $4.2M SBIR Phase II grant for next-generation synthetic biology tools in therapeutic antibody discovery.", date: "2026-03-26", relevance_score: 71, url: "https://reporter.nih.gov" },
  { id: "se6", source: "Orange Book", event_type: "patent_expiry", company_name: "AbbVie", domain: "abbvie.com", summary: "Key Humira biosimilar patent (US10,160,808) expires April 2026, opening market for 6 pending biosimilar applications.", date: "2026-03-25", relevance_score: 84, url: "https://www.fda.gov/drugs/drug-approvals-and-databases/approved-drug-products-therapeutic-equivalence-evaluations-orange-book" },
  { id: "se7", source: "PDUFA", event_type: "pdufa_date", company_name: "BioMarin", domain: "biomarin.com", summary: "PDUFA action date April 15 for vosoritide supplemental NDA in achondroplasia — expanded age range indication.", date: "2026-03-25", relevance_score: 67, url: "https://fda.gov" },
  { id: "se8", source: "Competitor", event_type: "competitor_new_product", company_name: "LabVantage", domain: "labvantage.com", summary: "LabVantage launched cloud-native LIMS module for biobanking with integrated sample tracking and compliance workflows.", date: "2026-03-24", relevance_score: 92, url: "https://labvantage.com" },
  { id: "se9", source: "Competitor", event_type: "competitor_hiring", company_name: "Benchling", domain: "benchling.com", summary: "Benchling posted 3 new Sales Engineering roles in Boston and 2 in San Francisco, signaling enterprise expansion.", date: "2026-03-24", relevance_score: 65, url: "https://benchling.com/careers" },
  { id: "se10", source: "EMA", event_type: "fda_approval", company_name: "Novartis", domain: "novartis.com", summary: "EMA grants conditional marketing authorization for Kisqali in early-stage HR+/HER2- breast cancer.", date: "2026-03-23", relevance_score: 79, url: "https://www.ema.europa.eu" },
  { id: "se11", source: "ClinicalTrials", event_type: "clinical_trial_update", company_name: "Moderna", domain: "modernatx.com", summary: "Phase 2 results for mRNA-4157 (personalized cancer vaccine) show 65% reduction in recurrence when combined with Keytruda.", date: "2026-03-23", relevance_score: 93, url: "https://clinicaltrials.gov" },
  { id: "se12", source: "SEC EDGAR", event_type: "funding_round", company_name: "Recursion Pharmaceuticals", domain: "recursion.com", summary: "Series D round of $150M led by SoftBank Vision Fund to scale AI-driven drug discovery platform.", date: "2026-03-22", relevance_score: 77, url: "https://sec.gov/edgar" },
  { id: "se13", source: "PubMed", event_type: "publication", company_name: "Pacific Biosciences", domain: "pacb.com", summary: "Published benchmark study in Genome Research showing Revio system achieves 30x human genome coverage in under 24 hours.", date: "2026-03-22", relevance_score: 70, url: "https://pubmed.ncbi.nlm.nih.gov" },
  { id: "se14", source: "Competitor", event_type: "competitor_new_product", company_name: "Sapio Sciences", domain: "sapiosciences.com", summary: "Sapio Sciences releases AI-powered experiment recommendation engine integrated with their ELN platform.", date: "2026-03-21", relevance_score: 86, url: "https://sapiosciences.com" },
  { id: "se15", source: "openFDA", event_type: "fda_approval", company_name: "Sarepta Therapeutics", domain: "sarepta.com", summary: "FDA converts accelerated approval of ELEVIDYS (delandistrogene moxeparvovec) to traditional approval for DMD.", date: "2026-03-21", relevance_score: 90, url: "https://www.fda.gov/drugs" },
  { id: "se16", source: "NIH RePORTER", event_type: "nih_grant", company_name: "10x Genomics", domain: "10xgenomics.com", summary: "NIH awards $6.8M R01 grant supporting spatial transcriptomics atlas of human brain development.", date: "2026-03-20", relevance_score: 74, url: "https://reporter.nih.gov" },
  { id: "se17", source: "Competitor", event_type: "competitor_hiring", company_name: "LabWare", domain: "labware.com", summary: "LabWare expanding APAC presence with 5 new hires in Singapore and 3 in Tokyo.", date: "2026-03-20", relevance_score: 58, url: "https://labware.com" },
  { id: "se18", source: "Orange Book", event_type: "patent_expiry", company_name: "Merck", domain: "merck.com", summary: "Keytruda composition-of-matter patent (US8,168,757) expiration date confirmed for January 2028, triggering biosimilar development race.", date: "2026-03-19", relevance_score: 89, url: "https://www.fda.gov/drugs" },
  { id: "se19", source: "ClinicalTrials", event_type: "clinical_trial_update", company_name: "CRISPR Therapeutics", domain: "crisprtx.com", summary: "Phase 1/2 data for CTX310 (in vivo gene editing for cardiovascular disease) shows 60% Lp(a) reduction at 6 months.", date: "2026-03-19", relevance_score: 91, url: "https://clinicaltrials.gov" },
  { id: "se20", source: "Competitor", event_type: "competitor_new_product", company_name: "LabVantage", domain: "labvantage.com", summary: "LabVantage announces partnership with AWS for managed LIMS hosting, targeting mid-market pharma companies.", date: "2026-03-18", relevance_score: 80, url: "https://labvantage.com" },
];

// ── Signals: Discovered Accounts ──
export const mockDiscoveredAccounts: DiscoveredAccount[] = [
  { id: "da1", company_name: "Precision BioLogic", domain: "precisionbiologic.com", source: "openFDA", icp_score: 88, status: "new" },
  { id: "da2", company_name: "Agilent Technologies", domain: "agilent.com", source: "PubMed", icp_score: 92, status: "enriched" },
  { id: "da3", company_name: "Thermo Fisher Scientific", domain: "thermofisher.com", source: "SEC EDGAR", icp_score: 95, status: "qualified" },
  { id: "da4", company_name: "Revvity (PerkinElmer)", domain: "revvity.com", source: "ClinicalTrials", icp_score: 78, status: "pushed_to_crm" },
  { id: "da5", company_name: "Azenta Life Sciences", domain: "azenta.com", source: "NIH RePORTER", icp_score: 71, status: "new" },
  { id: "da6", company_name: "Bruker Corporation", domain: "bruker.com", source: "PubMed", icp_score: 65, status: "enriched" },
  { id: "da7", company_name: "Danaher (Beckman)", domain: "danaher.com", source: "SEC EDGAR", icp_score: 44, status: "disqualified" },
  { id: "da8", company_name: "Sartorius AG", domain: "sartorius.com", source: "openFDA", icp_score: 83, status: "new" },
];

// ── Competitive ──
export const mockCompetitors: Competitor[] = [
  { name: "LabVantage", domain: "labvantage.com", signal_count: 8, latest_event: "Launched cloud-native LIMS module for biobanking", latest_event_date: "2026-03-24" },
  { name: "LabWare", domain: "labware.com", signal_count: 5, latest_event: "Expanding APAC presence with new hires in Singapore and Tokyo", latest_event_date: "2026-03-20" },
  { name: "Benchling", domain: "benchling.com", signal_count: 6, latest_event: "Posted 3 new Sales Engineering roles in Boston", latest_event_date: "2026-03-24" },
  { name: "Sapio Sciences", domain: "sapiosciences.com", signal_count: 4, latest_event: "Released AI-powered experiment recommendation engine", latest_event_date: "2026-03-21" },
];

export const mockCompetitiveSignals: SignalEvent[] = [
  { id: "cs1", source: "Competitor", event_type: "competitor_new_product", company_name: "LabVantage", domain: "labvantage.com", summary: "LabVantage launched cloud-native LIMS module for biobanking with integrated sample tracking and compliance workflows.", date: "2026-03-24", relevance_score: 92, url: "https://labvantage.com" },
  { id: "cs2", source: "Competitor", event_type: "competitor_impression_share_surge", company_name: "LabVantage", domain: "labvantage.com", summary: "LabVantage impression share increased 15% on 'LIMS software' keywords this week.", date: "2026-03-22", relevance_score: 78, url: "" },
  { id: "cs3", source: "Competitor", event_type: "competitor_new_product", company_name: "LabVantage", domain: "labvantage.com", summary: "LabVantage announces partnership with AWS for managed LIMS hosting, targeting mid-market pharma.", date: "2026-03-18", relevance_score: 80, url: "https://labvantage.com" },
  { id: "cs4", source: "Competitor", event_type: "competitor_hiring", company_name: "Benchling", domain: "benchling.com", summary: "Benchling posted 3 new Sales Engineering roles in Boston and 2 in San Francisco.", date: "2026-03-24", relevance_score: 65, url: "https://benchling.com/careers" },
  { id: "cs5", source: "Competitor", event_type: "competitor_new_product", company_name: "Benchling", domain: "benchling.com", summary: "Benchling R&D Cloud adds GxP-compliant audit trail module targeting regulated pharma workflows.", date: "2026-03-19", relevance_score: 85, url: "https://benchling.com" },
  { id: "cs6", source: "Competitor", event_type: "competitor_new_reviews", company_name: "LabWare", domain: "labware.com", summary: "LabWare received 4 new G2 reviews (avg 3.8 stars) — users cite complexity as main concern.", date: "2026-03-22", relevance_score: 60, url: "https://g2.com/products/labware" },
  { id: "cs7", source: "Competitor", event_type: "competitor_hiring", company_name: "LabWare", domain: "labware.com", summary: "LabWare expanding APAC presence with 5 new hires in Singapore and 3 in Tokyo.", date: "2026-03-20", relevance_score: 58, url: "https://labware.com" },
  { id: "cs8", source: "Competitor", event_type: "competitor_new_product", company_name: "Sapio Sciences", domain: "sapiosciences.com", summary: "Sapio Sciences releases AI-powered experiment recommendation engine integrated with their ELN platform.", date: "2026-03-21", relevance_score: 86, url: "https://sapiosciences.com" },
  { id: "cs9", source: "Competitor", event_type: "competitor_rating_change", company_name: "Sapio Sciences", domain: "sapiosciences.com", summary: "Sapio Sciences G2 rating increased from 4.2 to 4.5 stars after 12 new enterprise reviews.", date: "2026-03-17", relevance_score: 72, url: "https://g2.com" },
];

const generateAuctionInsights = (): AuctionInsightPoint[] => {
  const data: AuctionInsightPoint[] = [];
  const now = new Date();
  for (let i = 29; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    data.push({
      date: d.toISOString().split("T")[0],
      client: 28 + Math.random() * 10,
      labvantage: 22 + Math.random() * 12,
      labware: 15 + Math.random() * 8,
      benchling: 18 + Math.random() * 10,
      sapio: 10 + Math.random() * 8,
    });
  }
  return data;
};
export const mockAuctionInsights = generateAuctionInsights();

// ── Outreach ──
const generatePartnerMetrics = (): PartnerMetric[] => {
  const data: PartnerMetric[] = [];
  const now = new Date();
  for (let i = 59; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split("T")[0];
    const liSent = 8 + Math.floor(Math.random() * 12);
    const liReplies = Math.floor(liSent * (0.08 + Math.random() * 0.12));
    const emSent = 15 + Math.floor(Math.random() * 20);
    const emReplies = Math.floor(emSent * (0.05 + Math.random() * 0.1));
    data.push({
      date: dateStr, partner_name: "Succession", channel: "linkedin",
      sequences_sent: liSent, replies: liReplies, positive_replies: Math.floor(liReplies * 0.6),
      meetings_booked: Math.random() > 0.7 ? 1 : 0, response_rate: parseFloat(((liReplies / liSent) * 100).toFixed(1)),
    });
    data.push({
      date: dateStr, partner_name: "Succession", channel: "email",
      sequences_sent: emSent, replies: emReplies, positive_replies: Math.floor(emReplies * 0.5),
      meetings_booked: Math.random() > 0.75 ? 1 : 0, response_rate: parseFloat(((emReplies / emSent) * 100).toFixed(1)),
    });
  }
  return data;
};
export const mockPartnerMetrics = generatePartnerMetrics();

export const mockAdChanges: AdChange[] = [
  { id: "ac1", platform: "google", campaign_name: "LIMS Demo Requests - Search", change_type: "budget", old_value: "$100/day", new_value: "$150/day", reason: "Increasing budget due to strong CPA performance and available headroom.", status: "applied", requested_by: "Jake Strich", requested_at: "2026-03-27T10:00:00Z", applied_at: "2026-03-27T10:15:00Z" },
  { id: "ac2", platform: "google", campaign_name: "CAR-T Therapy Awareness", change_type: "negative_keyword", old_value: "—", new_value: "free (broad)", reason: "12% of clicks from non-commercial intent queries containing 'free'.", status: "applied", requested_by: "AI Engine", requested_at: "2026-03-26T14:30:00Z", applied_at: "2026-03-26T15:00:00Z" },
  { id: "ac3", platform: "linkedin", campaign_name: "Oncology KOL Engagement", change_type: "status", old_value: "Active", new_value: "Paused", reason: "CPA 2.1x target. Pausing to restructure targeting.", status: "applied", requested_by: "Jake Strich", requested_at: "2026-03-25T09:00:00Z", applied_at: "2026-03-25T09:05:00Z" },
  { id: "ac4", platform: "google", campaign_name: "Flow Cytometry Demo Requests", change_type: "bid", old_value: "$4.50 max CPC", new_value: "$5.25 max CPC", reason: "Increasing bid to maintain position 1 on high-intent keywords.", status: "pending", requested_by: "AI Engine", requested_at: "2026-03-28T08:00:00Z" },
  { id: "ac5", platform: "google", campaign_name: "CRISPR Research Tools", change_type: "budget", old_value: "$100/day", new_value: "$85/day", reason: "Quality score dropped — reducing spend until ad copy is refreshed.", status: "pending", requested_by: "AI Engine", requested_at: "2026-03-28T09:30:00Z" },
  { id: "ac6", platform: "google", campaign_name: "Competitor Conquest - LabVantage", change_type: "negative_keyword", old_value: "—", new_value: "labvantage careers (exact)", reason: "Filtering out job-seeking traffic on competitor brand terms.", status: "approved", requested_by: "Jake Strich", requested_at: "2026-03-24T11:00:00Z" },
  { id: "ac7", platform: "linkedin", campaign_name: "Lab Director Targeting - LinkedIn", change_type: "budget", old_value: "$200/day", new_value: "$250/day", reason: "Scaling winning audience segment — Lab Directors in pharma companies 500+ employees.", status: "applied", requested_by: "Ben Torres", requested_at: "2026-03-23T16:00:00Z", applied_at: "2026-03-23T16:10:00Z" },
  { id: "ac8", platform: "google", campaign_name: "LIMS Demo Requests - Search", change_type: "bid", old_value: "$6.00 max CPC", new_value: "$5.00 max CPC", reason: "Reducing bids on broad match keywords with low conversion rate.", status: "failed", requested_by: "AI Engine", requested_at: "2026-03-22T07:00:00Z" },
  { id: "ac9", platform: "google", campaign_name: "CAR-T Therapy Awareness", change_type: "status", old_value: "Active", new_value: "Paused", reason: "Weekend pause to conserve budget.", status: "rolled_back", requested_by: "Jake Strich", requested_at: "2026-03-21T18:00:00Z", applied_at: "2026-03-21T18:05:00Z" },
  { id: "ac10", platform: "linkedin", campaign_name: "Bioprocessing Webinar Promo", change_type: "budget", old_value: "$150/day", new_value: "$200/day", reason: "Webinar registration rate exceeding target — scaling for final push.", status: "applied", requested_by: "Ben Torres", requested_at: "2026-03-20T10:00:00Z", applied_at: "2026-03-20T10:12:00Z" },
  { id: "ac11", platform: "google", campaign_name: "Flow Cytometry Demo Requests", change_type: "negative_keyword", old_value: "—", new_value: "used flow cytometer (phrase)", reason: "Filtering out searches for used/refurbished equipment.", status: "applied", requested_by: "AI Engine", requested_at: "2026-03-19T13:00:00Z", applied_at: "2026-03-19T13:30:00Z" },
  { id: "ac12", platform: "google", campaign_name: "CRISPR Research Tools", change_type: "bid", old_value: "$3.80 max CPC", new_value: "$4.20 max CPC", reason: "Lost impression share due to rank — increasing bid on top 5 keywords.", status: "applied", requested_by: "AI Engine", requested_at: "2026-03-18T09:00:00Z", applied_at: "2026-03-18T09:20:00Z" },
];

// ── Settings ──
export const mockCollectors: CollectorConfig[] = [
  { name: "openFDA", description: "Drug approvals, safety alerts, and device clearances", frequency: "daily", enabled: true },
  { name: "ClinicalTrials.gov", description: "Clinical trial registrations, status updates, and results", frequency: "daily", enabled: true },
  { name: "PubMed", description: "Scientific publications and research papers", frequency: "daily", enabled: true },
  { name: "NIH RePORTER", description: "NIH-funded grants including SBIR/STTR awards", frequency: "weekly", enabled: true },
  { name: "SEC EDGAR", description: "SEC filings, 10-K reports, and funding disclosures", frequency: "daily", enabled: true },
  { name: "Orange Book", description: "Patent expirations and therapeutic equivalence data", frequency: "weekly", enabled: true },
  { name: "EMA", description: "European Medicines Agency marketing authorizations", frequency: "daily", enabled: true },
  { name: "PDUFA", description: "FDA prescription drug user fee action dates", frequency: "weekly", enabled: true },
  { name: "Web Presence Monitor", description: "Track competitor website changes, new pages, and messaging", frequency: "daily", enabled: false },
  { name: "Job Posting Monitor", description: "Track competitor hiring patterns across LinkedIn and job boards", frequency: "daily", enabled: true },
  { name: "Review Sites", description: "G2, Capterra, and TrustRadius review monitoring", frequency: "weekly", enabled: true },
  { name: "Auction Insights", description: "Google Ads auction insights and impression share tracking", frequency: "hourly", enabled: true },
];

export const mockUsers: UserRecord[] = [
  { id: "u1", name: "Jake Strich", email: "jake@growth.bio", role: "admin", last_login: "2026-03-29T08:30:00Z" },
  { id: "u2", name: "Ben Torres", email: "ben@growth.bio", role: "viewer", last_login: "2026-03-28T14:15:00Z" },
  { id: "u3", name: "Dr. Sarah Chen", email: "s.chen@acmediag.com", role: "viewer", last_login: "2026-03-27T10:00:00Z" },
];