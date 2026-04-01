import type { SignalContact } from "../types/dashboard";

// Mock contacts keyed by signal id — 3-5 contacts per signal
const baseContacts: SignalContact[] = [
  { id: "sc1", name: "Dr. Sarah Chen", title: "VP Research & Development", email: "s.chen@acmediag.com", linkedin_url: "https://linkedin.com/in/sarahchen", icp_score: 92 },
  { id: "sc2", name: "Michael Rivera", title: "Lab Director", email: "m.rivera@novabio.com", linkedin_url: "https://linkedin.com/in/mrivera", icp_score: 85 },
  { id: "sc3", name: "Jennifer Park", title: "Head of Informatics", email: "j.park@helixthera.com", linkedin_url: "https://linkedin.com/in/jpark", icp_score: 78 },
  { id: "sc4", name: "David Thompson", title: "Director of Quality", email: "d.thompson@meridianpharma.com", linkedin_url: "https://linkedin.com/in/dthompson", icp_score: 71 },
  { id: "sc5", name: "Dr. Lisa Wang", title: "Chief Scientific Officer", email: "l.wang@cascadegenomics.com", linkedin_url: "https://linkedin.com/in/lisawang", icp_score: 95 },
  { id: "sc6", name: "Robert Kim", title: "VP Operations", email: "r.kim@apexbio.com", linkedin_url: "https://linkedin.com/in/robertkim", icp_score: 88 },
  { id: "sc7", name: "Amanda Foster", title: "Lab Manager", email: "a.foster@veridianlabs.com", linkedin_url: "https://linkedin.com/in/afoster", icp_score: 64 },
  { id: "sc8", name: "James Mitchell", title: "Head of R&D", email: "j.mitchell@northwindbio.com", linkedin_url: "https://linkedin.com/in/jmitchell", icp_score: 82 },
  { id: "sc9", name: "Dr. Emily Zhang", title: "Director of Clinical Ops", email: "e.zhang@genesisdiag.com", linkedin_url: "https://linkedin.com/in/emilyzhang", icp_score: 90 },
  { id: "sc10", name: "Carlos Mendez", title: "VP Engineering", email: "c.mendez@biosphere.com", linkedin_url: "https://linkedin.com/in/cmendez", icp_score: 73 },
];

export function getMockContactsForSignal(signalId: string): SignalContact[] {
  // Deterministic slice based on signal id hash
  const hash = signalId.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  const start = hash % 6;
  const count = 3 + (hash % 3); // 3-5 contacts
  const result: SignalContact[] = [];
  for (let i = 0; i < count; i++) {
    const src = baseContacts[(start + i) % baseContacts.length];
    result.push({ ...src, id: `${signalId}-${src.id}` });
  }
  return result;
}
