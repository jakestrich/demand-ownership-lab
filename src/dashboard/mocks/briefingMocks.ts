import { Briefing } from "../types/dashboard";

export const mockBriefings: Briefing[] = [
  {
    id: "br-1",
    week_start: "2026-03-23",
    week_end: "2026-03-29",
    generated_at: "2026-03-29T08:00:00Z",
    slack_delivered: true,
    top_signals: [
      { title: "FDA approves new LIMS guidance", source: "openFDA", relevance_score: 92, summary: "New FDA guidance on laboratory information management systems creates demand for compliant solutions." },
      { title: "Benchling Series F announcement", source: "Crunchbase", relevance_score: 85, summary: "Benchling raises $200M Series F, signaling continued investment in life sciences R&D platforms." },
      { title: "NIH grant cycle opening", source: "NIH Reporter", relevance_score: 78, summary: "New NIH grant cycle opens for biotech startups, potential pipeline for funded prospects." },
    ],
    campaign_performance: [
      { name: "Google — LIMS Keywords", spend: 4200, conversions: 18, spend_change: 12, conversions_change: 25 },
      { name: "LinkedIn — Decision Makers", spend: 3100, conversions: 8, spend_change: -5, conversions_change: -12 },
      { name: "Google — Competitor Terms", spend: 1800, conversions: 6, spend_change: 8, conversions_change: 50 },
    ],
    pipeline_changes: {
      new_deals: [
        { name: "Acme Genomics Platform", amount: 120000, company: "Acme Genomics" },
        { name: "BioVenture LIMS Migration", amount: 85000, company: "BioVenture Labs" },
      ],
      stage_movements: [
        { name: "LabCorp Analytics Suite", from: "Discovery", to: "Proposal" },
        { name: "GeneTech Data Platform", from: "Proposal", to: "Negotiation" },
      ],
      closed_won: [{ name: "PharmaCo Integration", amount: 95000 }],
      closed_lost: [{ name: "SmallBio Starter", amount: 25000 }],
    },
    competitive_moves: [
      { competitor: "LabWare", summary: "Launched new cloud-native LIMS offering targeting mid-market biotech." },
      { competitor: "Benchling", summary: "Expanded sales team in EU region with 15 new hires." },
    ],
    recommended_actions: [
      { id: "ra-1", action: "Increase budget on Google Competitor Terms — CPA down 30% WoW", priority: "high", status: "pending" },
      { id: "ra-2", action: "Pause LinkedIn Decision Makers ad set B — CTR below threshold", priority: "medium", status: "pending" },
      { id: "ra-3", action: "Follow up on Acme Genomics — high ICP score, demo requested", priority: "high", status: "completed" },
    ],
  },
  {
    id: "br-2",
    week_start: "2026-03-16",
    week_end: "2026-03-22",
    generated_at: "2026-03-22T08:00:00Z",
    slack_delivered: true,
    top_signals: [
      { title: "EMA regulatory update on data integrity", source: "EMA", relevance_score: 88, summary: "European Medicines Agency updates data integrity requirements affecting lab software vendors." },
      { title: "Twist Bioscience earnings beat", source: "SEC Filings", relevance_score: 72, summary: "Twist Bioscience reports strong Q1, indicating healthy biotech market conditions." },
    ],
    campaign_performance: [
      { name: "Google — LIMS Keywords", spend: 3750, conversions: 14, spend_change: -3, conversions_change: -7 },
      { name: "LinkedIn — Decision Makers", spend: 3260, conversions: 9, spend_change: 10, conversions_change: 15 },
    ],
    pipeline_changes: {
      new_deals: [{ name: "LabCorp Analytics Suite", amount: 200000, company: "LabCorp" }],
      stage_movements: [{ name: "PharmaCo Integration", from: "Negotiation", to: "Closed Won" }],
      closed_won: [],
      closed_lost: [],
    },
    competitive_moves: [
      { competitor: "Sapio Sciences", summary: "Released AI-powered experiment planning module." },
    ],
    recommended_actions: [
      { id: "ra-4", action: "A/B test new ad copy on LIMS Keywords campaign", priority: "medium", status: "completed" },
      { id: "ra-5", action: "Review LabCorp deal — large opportunity, needs executive sponsor", priority: "high", status: "pending" },
    ],
  },
  {
    id: "br-3",
    week_start: "2026-03-09",
    week_end: "2026-03-15",
    generated_at: "2026-03-15T08:00:00Z",
    slack_delivered: false,
    top_signals: [
      { title: "JP Morgan Healthcare Conference highlights", source: "Industry News", relevance_score: 80, summary: "Key takeaways from JPM conference point to increased digital transformation budgets in pharma." },
    ],
    campaign_performance: [
      { name: "Google — LIMS Keywords", spend: 3870, conversions: 15, spend_change: 5, conversions_change: 10 },
    ],
    pipeline_changes: {
      new_deals: [],
      stage_movements: [],
      closed_won: [{ name: "MedTech Starter Pack", amount: 45000 }],
      closed_lost: [],
    },
    competitive_moves: [],
    recommended_actions: [
      { id: "ra-6", action: "Expand keyword list with newly trending LIMS terms", priority: "low", status: "completed" },
    ],
  },
];
