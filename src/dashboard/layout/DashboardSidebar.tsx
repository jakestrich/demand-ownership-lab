import { useLocation, Link } from "react-router-dom";
import {
  LayoutDashboard,
  BarChart3,
  GitPullRequest,
  Radio,
  Swords,
  Send,
  Newspaper,
  Shield,
  Settings,
  PanelLeftClose,
  PanelLeft,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { ClientSelector } from "../components/ClientSelector";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import growthbioWhiteLogo from "@/assets/logos/growthbio-white.png";

const navItems = [
  { title: "Overview", path: "/overview", icon: LayoutDashboard },
  { title: "Campaigns", path: "/campaigns", icon: BarChart3 },
  { title: "Pipeline", path: "/pipeline", icon: GitPullRequest },
  { title: "Signals", path: "/signals", icon: Radio },
  { title: "Competitive", path: "/competitive", icon: Swords },
  { title: "Outreach", path: "/outreach", icon: Send },
  { title: "Briefings", path: "/briefings", icon: Newspaper },
  { title: "Admin", path: "/admin", icon: Shield, requireRole: "super_admin" as const },
  { title: "Settings", path: "/settings", icon: Settings },
];

export function DashboardSidebar() {
  const location = useLocation();
  const { state, toggleSidebar } = useSidebar();
  const { role } = useAuth();
  const collapsed = state === "collapsed";

  const visibleItems = navItems.filter(
    (item) => !item.requireRole || role === item.requireRole
  );

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border lg:block">
      <SidebarHeader className="p-4">
        <Link to="/overview" className="flex items-center mb-4">
          <img
            src={growthbioWhiteLogo}
            alt="growthbio"
            style={{
              width: collapsed ? 32 : 120,
              height: "auto",
              objectFit: "contain",
              objectPosition: collapsed ? "right center" : "left center",
            }}
            className="transition-all duration-200"
          />
        </Link>
        {!collapsed && <ClientSelector />}
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {visibleItems.map((item) => {
                const isActive = location.pathname === item.path || (item.path === "/admin" && location.pathname.startsWith("/admin"));
                return (
                  <SidebarMenuItem key={item.path}>
                    <SidebarMenuButton
                      asChild
                      className={
                        isActive
                          ? "bg-sidebar-accent text-primary border-l-2 border-primary font-medium"
                          : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                      }
                    >
                      <Link to={item.path} className="flex items-center gap-3">
                        <item.icon className="h-4 w-4 shrink-0" />
                        {!collapsed && <span>{item.title}</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
          className="w-full text-sidebar-foreground hover:text-sidebar-accent-foreground hover:bg-sidebar-accent"
        >
          {collapsed ? <PanelLeft className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
