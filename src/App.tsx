import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { ProtectedRoute } from "./components/ProtectedRoute";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import { DashboardLayout } from "./dashboard/layout/DashboardLayout";
import Overview from "./dashboard/views/Overview";
import Campaigns from "./dashboard/views/Campaigns";
import Signals from "./dashboard/views/Signals";
import Admin from "./dashboard/views/Admin";
import ComingSoon from "./dashboard/views/ComingSoon";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
              <Route index element={<Navigate to="overview" replace />} />
              <Route path="overview" element={<Overview />} />
              <Route path="campaigns" element={<Campaigns />} />
              <Route path="signals" element={<Signals />} />
              <Route path="pipeline" element={<ComingSoon title="Pipeline" />} />
              <Route path="competitive" element={<ComingSoon title="Competitive" />} />
              <Route path="outreach" element={<ComingSoon title="Outreach" />} />
              <Route path="briefings" element={<ComingSoon title="Briefings" />} />
              <Route path="settings" element={<ComingSoon title="Settings" />} />
              <Route path="admin" element={<Admin />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
