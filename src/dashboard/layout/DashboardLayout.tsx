import { useState } from "react";
import { useOutlet } from "react-router-dom";
import { ClientProvider } from "@/contexts/ClientContext";
import { DashboardSidebar } from "./DashboardSidebar";
import { DashboardTopBar } from "./DashboardTopBar";
import { AskFloatingButton } from "../components/AskFloatingButton";

export function DashboardLayout() {
  const outlet = useOutlet();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <ClientProvider>
      <div className="min-h-screen bg-background text-foreground flex">
        <DashboardSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="flex-1 flex flex-col min-w-0">
          <DashboardTopBar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
          <main className="flex-1 overflow-auto px-4 py-6 lg:px-9">
            {outlet}
          </main>
        </div>
        <AskFloatingButton />
      </div>
    </ClientProvider>
  );
}
