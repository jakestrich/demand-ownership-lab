import { Routes, Route, useNavigate, useLocation, Navigate } from "react-router-dom";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/contexts/AuthContext";
import AdminOverview from "./AdminOverview";
import AdminUsers from "./AdminUsers";
import AdminSystem from "./AdminSystem";
import AdminOnboard from "./AdminOnboard";

const tabs = [
  { label: "Overview", path: "/admin" },
  { label: "Users", path: "/admin/users" },
  { label: "System", path: "/admin/system" },
  { label: "Onboard Client", path: "/admin/onboard" },
];

export default function AdminPanel() {
  const navigate = useNavigate();
  const location = useLocation();
  const { role, roleLoading } = useAuth();

  if (roleLoading) return null;

  if (role !== "super_admin") {
    return <Navigate to="/overview" replace />;
  }

  const currentTab = tabs.find((t) => t.path === location.pathname)?.path || "/admin";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Admin Panel</h1>
        <p className="text-muted-foreground text-sm mt-1">Super-admin controls for all clients and system configuration.</p>
      </div>

      <Tabs value={currentTab} onValueChange={(v) => navigate(v)}>
        <TabsList className="bg-muted/50 border border-border">
          {tabs.map((tab) => (
            <TabsTrigger key={tab.path} value={tab.path} className="data-[state=active]:bg-card data-[state=active]:text-foreground">
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <Routes>
        <Route index element={<AdminOverview />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="system" element={<AdminSystem />} />
        <Route path="onboard" element={<AdminOnboard />} />
      </Routes>
    </div>
  );
}
