import { useLocation, Link } from "react-router-dom";
import {
  LayoutDashboard,
  BarChart3,
  GitPullRequest,
  Radio,
  Swords,
  Send,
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

const navItems = [
  { title: "Overview", path: "/app/overview", icon: LayoutDashboard },
  { title: "Campaigns", path: "/app/campaigns", icon: BarChart3 },
  { title: "Pipeline", path: "/app/pipeline", icon: GitPullRequest },
  { title: "Signals", path: "/app/signals", icon: Radio },
  { title: "Competitive", path: "/app/competitive", icon: Swords },
  { title: "Outreach", path: "/app/outreach", icon: Send },
  { title: "Settings", path: "/app/settings", icon: Settings },
];

export function DashboardSidebar() {
  const location = useLocation();
  const { state, toggleSidebar } = useSidebar();
  const collapsed = state === "collapsed";

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarHeader className="p-4">
        <Link to="/app/overview" className="flex items-center gap-2 mb-4">
          <span className="text-lg font-bold text-primary-foreground tracking-tight">
            {collapsed ? "g" : "growthbio"}
          </span>
        </Link>
        {!collapsed && <ClientSelector />}
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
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
