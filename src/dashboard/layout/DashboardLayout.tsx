import { Outlet } from "react-router-dom";
import { SidebarProvider } from "@/components/ui/sidebar";
import { ClientProvider } from "@/contexts/ClientContext";
import { DashboardSidebar } from "./DashboardSidebar";
import { DashboardTopBar } from "./DashboardTopBar";

export function DashboardLayout() {
  return (
    <ClientProvider>
      <div className="dashboard min-h-screen bg-background text-foreground">
        <SidebarProvider>
          <div className="min-h-screen flex w-full">
            <DashboardSidebar />
            <div className="flex-1 flex flex-col min-w-0">
              <DashboardTopBar />
              <main className="flex-1 overflow-auto p-4 lg:p-6">
                <Outlet />
              </main>
            </div>
          </div>
        </SidebarProvider>
      </div>
    </ClientProvider>
  );
}
