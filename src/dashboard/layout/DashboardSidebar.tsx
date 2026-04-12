import { useLocation, Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, BarChart3, GitPullRequest, Radio, Swords,
  Send, Newspaper, Settings, ChevronDown, LogOut, Shield,
} from "lucide-react";
import { useClient } from "@/contexts/ClientContext";
import { useAuth } from "@/contexts/AuthContext";
import growthbioWhiteLogo from "@/assets/logos/growthbio-white.png";
import { cn } from "@/lib/utils";

const navItems = [
  { title: "Overview", path: "/overview", icon: LayoutDashboard },
  { title: "Campaigns", path: "/campaigns", icon: BarChart3 },
  { title: "Signals", path: "/signals", icon: Radio },
  { title: "Pipeline", path: "/pipeline", icon: GitPullRequest, comingSoon: true },
  { title: "Competitive", path: "/competitive", icon: Swords, comingSoon: true },
  { title: "Outreach", path: "/outreach", icon: Send, comingSoon: true },
  { title: "Briefings", path: "/briefings", icon: Newspaper, comingSoon: true },
  { title: "Settings", path: "/settings", icon: Settings, comingSoon: true },
];

interface DashboardSidebarProps {
  open: boolean;
  onClose: () => void;
}

export function DashboardSidebar({ open, onClose }: DashboardSidebarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { clients, selectedClient, setSelectedClient, isAdmin } = useClient();
  const { signOut } = useAuth();

  const handleSignOut = () => {
    signOut();
    navigate("/login");
  };

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={onClose} />
      )}

      <aside
        className={cn(
          "fixed top-0 left-0 z-50 h-full w-[220px] flex flex-col border-r border-secondary bg-[hsl(var(--sidebar-background))] transition-transform duration-200",
          "lg:translate-x-0 lg:static lg:z-auto",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Logo */}
        <div className="px-5 pt-6 pb-4">
          <Link to="/overview" onClick={onClose}>
            <img src={growthbioWhiteLogo} alt="growthbio" className="h-6 object-contain object-left" />
          </Link>
        </div>

        {/* Client selector (admin only) */}
        {isAdmin && (
          <div className="px-4 pb-4">
            <div className="relative">
              <select
                value={selectedClient.slug}
                onChange={(e) => {
                  const c = clients.find((cl) => cl.slug === e.target.value);
                  if (c) setSelectedClient(c);
                }}
                className="w-full pl-3 pr-8 py-2 text-[13px] bg-transparent border border-[hsla(43,100%,57%,0.3)] rounded-xl text-foreground appearance-none focus:outline-none focus:ring-1 focus:ring-[hsl(var(--gold))] cursor-pointer"
              >
                {clients.map((c) => (
                  <option key={c.slug} value={c.slug} className="bg-card">{c.name}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
            </div>
          </div>
        )}
        {!isAdmin && (
          <div className="px-5 pb-4">
            <p className="text-xs text-muted-foreground">{selectedClient.name}</p>
          </div>
        )}

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 space-y-0.5">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={cn(
                  "flex items-center gap-2.5 px-[11px] py-2 rounded-[10px] text-[13px] font-medium transition-colors",
                  isActive
                    ? "bg-[hsla(43,100%,57%,0.12)] text-[hsl(var(--gold))] shadow-[inset_2px_0_0_hsl(var(--gold))]"
                    : "text-muted-foreground hover:bg-[hsla(0,0%,100%,0.04)] hover:text-foreground"
                )}
              >
                <item.icon className="h-[15px] w-[15px] shrink-0" strokeWidth={1.8} />
                <span className="flex-1">{item.title}</span>
                {item.comingSoon && (
                  <span className="text-[9px] font-semibold uppercase px-2 py-[3px] rounded-full bg-muted text-muted-foreground">Soon</span>
                )}
              </Link>
            );
          })}

          {/* Admin nav */}
          {isAdmin && (
            <Link
              to="/admin"
              onClick={onClose}
              className={cn(
                "flex items-center gap-2.5 px-[11px] py-2 rounded-[10px] text-[13px] font-medium transition-colors",
                location.pathname === "/admin"
                  ? "bg-[hsla(43,100%,57%,0.12)] text-[hsl(var(--gold))] shadow-[inset_2px_0_0_hsl(var(--gold))]"
                  : "text-muted-foreground hover:bg-[hsla(0,0%,100%,0.04)] hover:text-foreground"
              )}
            >
              <Shield className="h-[15px] w-[15px] shrink-0" strokeWidth={1.8} />
              <span>Admin</span>
            </Link>
          )}
        </nav>

        {/* Footer */}
        <div className="p-3 border-t border-secondary space-y-2">
          <div className="flex items-center gap-2 px-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--success))] shadow-[0_0_4px_hsl(var(--success))]" />
            <span className="text-[11px] text-muted-foreground">Online</span>
          </div>
          <button
            onClick={handleSignOut}
            className="w-full flex items-center justify-center gap-1.5 px-3 py-2 text-xs text-muted-foreground border border-secondary rounded-lg hover:text-foreground hover:border-muted-foreground transition-colors"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign out
          </button>
        </div>
      </aside>
    </>
  );
}
