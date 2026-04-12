import { useLocation, Link } from "react-router-dom";
import {
  LayoutDashboard,
  BarChart3,
  GitPullRequest,
  Radio,
  Swords,
  Send,
  Newspaper,
  Settings,
  PanelLeftClose,
  PanelLeft,
  ChevronDown,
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
import { useClient } from "@/contexts/ClientContext";
import growthbioWhiteLogo from "@/assets/logos/growthbio-white.png";

const navItems = [
  { title: "Overview", path: "/overview", icon: LayoutDashboard },
  { title: "Campaigns", path: "/campaigns", icon: BarChart3 },
  { title: "Signals", path: "/signals", icon: Radio },
  { title: "Pipeline", path: "/pipeline", icon: GitPullRequest },
  { title: "Competitive", path: "/competitive", icon: Swords },
  { title: "Outreach", path: "/outreach", icon: Send },
  { title: "Briefings", path: "/briefings", icon: Newspaper },
  { title: "Settings", path: "/settings", icon: Settings },
];

export function DashboardSidebar() {
  const location = useLocation();
  const { state, toggleSidebar } = useSidebar();
  const { clients, selectedClient, setSelectedClient, isAdmin } = useClient();
  const collapsed = state === "collapsed";

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border lg:block bg-sidebar">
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
        {!collapsed && isAdmin && (
          <div className="relative">
            <select
              value={selectedClient.slug}
              onChange={(e) => {
                const c = clients.find((cl) => cl.slug === e.target.value);
                if (c) setSelectedClient(c);
              }}
              className="w-full pl-3 pr-8 py-2 text-sm bg-sidebar-accent border border-sidebar-border rounded-md text-sidebar-accent-foreground appearance-none focus:outline-none focus:ring-1 focus:ring-sidebar-ring cursor-pointer"
            >
              {clients.map((c) => (
                <option key={c.slug} value={c.slug}>{c.name}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-sidebar-foreground pointer-events-none" />
          </div>
        )}
        {!collapsed && !isAdmin && (
          <p className="text-xs text-sidebar-foreground px-1">{selectedClient.name}</p>
        )}
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => {
                const isActive = location.pathname === `/${item.path.replace(/^\//, "")}` || location.pathname === item.path;
                return (
                  <SidebarMenuItem key={item.path}>
                    <SidebarMenuButton
                      asChild
                      className={
                        isActive
                          ? "text-sidebar-primary border-l-[3px] border-sidebar-primary bg-[hsla(43,100%,57%,0.05)] font-medium"
                          : "text-sidebar-foreground hover:text-sidebar-accent-foreground hover:bg-sidebar-accent border-l-[3px] border-transparent"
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
        <button
          onClick={toggleSidebar}
          className="w-full p-2 text-sidebar-foreground hover:text-sidebar-accent-foreground hover:bg-sidebar-accent rounded-md transition-colors flex items-center justify-center"
        >
          {collapsed ? <PanelLeft className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
        </button>
      </SidebarFooter>
    </Sidebar>
  );
}
