import { useLocation } from "react-router-dom";
import { Menu } from "lucide-react";

const pageTitles: Record<string, string> = {
  "/overview": "Overview",
  "/campaigns": "Campaigns",
  "/signals": "Signals",
  "/pipeline": "Pipeline",
  "/competitive": "Competitive",
  "/outreach": "Outreach",
  "/briefings": "Briefings",
  "/settings": "Settings",
  "/admin": "Admin",
};

interface DashboardTopBarProps {
  onMenuClick: () => void;
  rightSlot?: React.ReactNode;
}

export function DashboardTopBar({ onMenuClick, rightSlot }: DashboardTopBarProps) {
  const location = useLocation();
  const title = pageTitles[location.pathname] || "Dashboard";

  return (
    <header className="sticky top-0 z-30 flex h-[58px] items-center justify-between border-b border-border bg-card px-4 lg:px-9">
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick} className="lg:hidden text-muted-foreground hover:text-foreground p-1">
          <Menu className="h-5 w-5" />
        </button>
        <h1 className="text-[28px] font-bold text-foreground leading-none">{title}</h1>
      </div>
      {rightSlot && <div className="flex items-center gap-3">{rightSlot}</div>}
    </header>
  );
}
