import { GitPullRequest, Swords, Send, Newspaper, Settings, type LucideIcon } from "lucide-react";

const PAGE_CONFIG: Record<string, { icon: LucideIcon; description: string }> = {
  Pipeline: { icon: GitPullRequest, description: "Pipeline tracking with HubSpot integration is on the way." },
  Competitive: { icon: Swords, description: "Competitive intelligence monitoring is on the way." },
  Outreach: { icon: Send, description: "Outreach campaign tracking is on the way." },
  Briefings: { icon: Newspaper, description: "AI-powered weekly briefings are on the way." },
  Settings: { icon: Settings, description: "Dashboard settings and integrations are on the way." },
};

export default function ComingSoon({ title }: { title: string }) {
  const config = PAGE_CONFIG[title] || { icon: Settings, description: "This feature is on the way." };
  const Icon = config.icon;

  return (
    <div className="flex items-center justify-center py-20">
      <div className="bg-card rounded-xl border border-[hsla(43,100%,57%,0.15)] p-12 max-w-[400px] w-full text-center">
        <Icon className="h-12 w-12 mx-auto mb-4 text-muted-foreground" strokeWidth={1.5} />
        <h2 className="text-[24px] font-semibold text-[hsl(var(--gold))] mb-2">Coming Soon</h2>
        <p className="text-[14px] text-muted-foreground">{config.description}</p>
      </div>
    </div>
  );
}
