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
import { Building2 } from "lucide-react";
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
    <Sidebar collapsible="icon" className="border-r border-[#3d2f25] lg:block bg-[#2F241D]">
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
            <Building2 className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
            <select
              value={selectedClient.slug}
              onChange={(e) => {
                const c = clients.find((cl) => cl.slug === e.target.value);
                if (c) setSelectedClient(c);
              }}
              className="w-full pl-8 pr-3 py-2 text-sm bg-[#3d2f25] border border-[#4d3f35] rounded-md text-white appearance-none focus:outline-none focus:ring-1 focus:ring-[#FFC425]"
            >
              {clients.map((c) => (
                <option key={c.slug} value={c.slug}>{c.name}</option>
              ))}
            </select>
          </div>
        )}
        {!collapsed && !isAdmin && (
          <p className="text-xs text-gray-400 px-1">{selectedClient.name}</p>
        )}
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
                          ? "bg-[#3d2f25] text-[#FFC425] border-l-2 border-[#FFC425] font-medium"
                          : "text-gray-300 hover:bg-[#3d2f25] hover:text-white"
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
          className="w-full p-2 text-gray-400 hover:text-white hover:bg-[#3d2f25] rounded-md transition-colors flex items-center justify-center"
        >
          {collapsed ? <PanelLeft className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
        </button>
      </SidebarFooter>
    </Sidebar>
  );
}
