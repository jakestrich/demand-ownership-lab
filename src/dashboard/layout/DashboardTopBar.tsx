import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Bell, User, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";
import { DateRangePicker } from "../components/DateRangePicker";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useAuth } from "@/contexts/AuthContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const pageTitles: Record<string, string> = {
  "/overview": "Overview",
  "/campaigns": "Campaigns",
  "/pipeline": "Pipeline",
  "/signals": "Signals",
  "/competitive": "Competitive",
  "/outreach": "Outreach",
  "/settings": "Settings",
};

interface Notification {
  id: string;
  type: "signal" | "ppc" | "deal" | "competitive" | "collector";
  summary: string;
  timestamp: string;
  read: boolean;
}

const DOT_COLORS: Record<Notification["type"], string> = {
  signal: "bg-red-500",
  ppc: "bg-yellow-500",
  deal: "bg-blue-500",
  competitive: "bg-orange-500",
  collector: "bg-muted-foreground",
};

const initialNotifications: Notification[] = [];

export function DashboardTopBar() {
  const location = useLocation();
  const navigate = useNavigate();
  const title = pageTitles[location.pathname] || "Dashboard";
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const { user, signOut, role } = useAuth();

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleSignOut = async () => {
    await signOut();
    navigate("/login");
  };

  const displayName = user?.user_metadata?.full_name || user?.email?.split("@")[0] || "User";
  const avatarUrl = user?.user_metadata?.avatar_url;
  const initials = displayName.charAt(0).toUpperCase();

  return (
    <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-border bg-background/95 backdrop-blur-sm px-4 lg:px-6">
      <div className="flex items-center gap-3">
        <SidebarTrigger className="text-muted-foreground hover:text-foreground" />
        <h1 className="text-lg font-semibold text-foreground">{title}</h1>
      </div>

      <div className="flex items-center gap-3">
        <DateRangePicker />

        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-foreground">
              <Bell className="h-4 w-4" />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-64 p-0 bg-card border-border">
            <div className="px-4 py-8 text-center">
              <p className="text-sm text-muted-foreground">Notifications coming soon</p>
            </div>
          </PopoverContent>
        </Popover>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full bg-secondary text-muted-foreground hover:text-foreground overflow-hidden">
              {avatarUrl ? (
                <img src={avatarUrl} alt={displayName} className="h-full w-full object-cover rounded-full" />
              ) : (
                <span className="text-xs font-semibold">{initials}</span>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48 bg-card border-border">
            <div className="px-3 py-2">
              <div className="flex items-center gap-2">
                <p className="text-sm font-medium text-foreground truncate">{displayName}</p>
                {role && (
                  <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full shrink-0 ${
                    role === "super_admin" ? "bg-primary/20 text-primary" :
                    role === "admin" ? "bg-primary/20 text-primary" :
                    role === "editor" ? "bg-blue-500/20 text-blue-400" :
                    "bg-muted text-muted-foreground"
                  }`}>
                    {role === "super_admin" ? "Admin" : role === "admin" ? "Admin" : role === "editor" ? "Editor" : "Viewer"}
                  </span>
                )}
              </div>
              <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => navigate("/settings")} className="cursor-pointer">
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleSignOut} className="cursor-pointer text-destructive focus:text-destructive">
              <LogOut className="h-4 w-4 mr-2" />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
