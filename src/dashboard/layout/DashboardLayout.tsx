import { useOutlet } from "react-router-dom";
import { SidebarProvider } from "@/components/ui/sidebar";
import { ClientProvider } from "@/contexts/ClientContext";
import { DashboardSidebar } from "./DashboardSidebar";
import { DashboardTopBar } from "./DashboardTopBar";
import { useIsMobile } from "@/hooks/use-mobile";

export function DashboardLayout() {
  const outlet = useOutlet();
  const isMobile = useIsMobile();

  return (
    <ClientProvider>
      <div className="min-h-screen bg-background text-foreground">
        <SidebarProvider defaultOpen={!isMobile}>
          <div className="min-h-screen flex w-full">
            <DashboardSidebar />
            <div className="flex-1 flex flex-col min-w-0">
              <DashboardTopBar />
              <main className="flex-1 overflow-auto p-4 lg:p-6">
                {outlet}
              </main>
            </div>
          </div>
        </SidebarProvider>
      </div>
    </ClientProvider>
  );
}
