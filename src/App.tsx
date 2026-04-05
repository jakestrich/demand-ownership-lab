import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { AuthProvider } from "./contexts/AuthContext";
import { ClientProvider } from "./contexts/ClientContext";
import { ProtectedRoute } from "./components/ProtectedRoute";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import ResetPassword from "./pages/ResetPassword";
import { DashboardLayout } from "./dashboard/layout/DashboardLayout";
import Overview from "./dashboard/views/Overview";
import Campaigns from "./dashboard/views/Campaigns";
import CampaignDetail from "./dashboard/views/CampaignDetail";
import Pipeline from "./dashboard/views/Pipeline";
import Signals from "./dashboard/views/Signals";
import Competitive from "./dashboard/views/Competitive";
import Outreach from "./dashboard/views/Outreach";
import DashboardSettings from "./dashboard/views/DashboardSettings";
import Briefings from "./dashboard/views/Briefings";
import AdminPanel from "./dashboard/views/admin/AdminPanel";
import Onboarding from "./pages/Onboarding";
import OAuthCallback from "./pages/OAuthCallback";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AuthProvider>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/reset-password" element={<ResetPassword />} />
              <Route path="/onboarding" element={<ProtectedRoute><Onboarding /></ProtectedRoute>} />
              <Route path="/oauth/:platform/callback" element={<OAuthCallback />} />
              <Route path="/" element={<ProtectedRoute><ClientProvider><DashboardLayout /></ClientProvider></ProtectedRoute>}>
                <Route index element={<Navigate to="overview" replace />} />
                <Route path="overview" element={<Overview />} />
                <Route path="campaigns" element={<Campaigns />} />
                <Route path="campaigns/:id" element={<CampaignDetail />} />
                <Route path="pipeline" element={<Pipeline />} />
                <Route path="signals" element={<Signals />} />
                <Route path="competitive" element={<Competitive />} />
                <Route path="outreach" element={<Outreach />} />
                <Route path="briefings" element={<Briefings />} />
                <Route path="admin/*" element={<AdminPanel />} />
                <Route path="settings" element={<DashboardSettings />} />
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
