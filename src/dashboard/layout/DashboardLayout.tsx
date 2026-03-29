import { useLocation, useOutlet } from "react-router-dom";
import { SidebarProvider } from "@/components/ui/sidebar";
import { ClientProvider } from "@/contexts/ClientContext";
import { DashboardSidebar } from "./DashboardSidebar";
import { DashboardTopBar } from "./DashboardTopBar";
import { AnimatePresence, motion } from "framer-motion";
import { useIsMobile } from "@/hooks/use-mobile";

export function DashboardLayout() {
  const location = useLocation();
  const outlet = useOutlet();
  const isMobile = useIsMobile();

  return (
    <ClientProvider>
      <div className="dashboard min-h-screen bg-background text-foreground">
        <SidebarProvider defaultOpen={!isMobile}>
          <div className="min-h-screen flex w-full">
            <DashboardSidebar />
            <div className="flex-1 flex flex-col min-w-0">
              <DashboardTopBar />
              <main className="flex-1 overflow-auto p-3 sm:p-4 lg:p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={location.pathname}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                  >
                    {outlet}
                  </motion.div>
                </AnimatePresence>
              </main>
            </div>
          </div>
        </SidebarProvider>
      </div>
    </ClientProvider>
  );
}
