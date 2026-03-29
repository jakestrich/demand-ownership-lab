import { createContext, useContext, useState, type ReactNode } from "react";
import type { Client, DateRange } from "@/dashboard/types/dashboard";
import { mockClients } from "@/dashboard/mocks/mockData";
import { format, subDays } from "date-fns";

interface ClientContextType {
  clients: Client[];
  selectedClient: Client;
  setSelectedClient: (client: Client) => void;
  dateRange: DateRange;
  setDateRange: (range: DateRange) => void;
}

const ClientContext = createContext<ClientContextType | null>(null);

export function ClientProvider({ children }: { children: ReactNode }) {
  const [selectedClient, setSelectedClient] = useState<Client>(mockClients[0]);
  const [dateRange, setDateRange] = useState<DateRange>({
    start_date: format(subDays(new Date(), 30), "yyyy-MM-dd"),
    end_date: format(new Date(), "yyyy-MM-dd"),
  });

  return (
    <ClientContext.Provider
      value={{
        clients: mockClients,
        selectedClient,
        setSelectedClient,
        dateRange,
        setDateRange,
      }}
    >
      {children}
    </ClientContext.Provider>
  );
}

export function useClient() {
  const ctx = useContext(ClientContext);
  if (!ctx) throw new Error("useClient must be used within ClientProvider");
  return ctx;
}
