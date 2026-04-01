import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Client, DateRange } from "@/dashboard/types/dashboard";
import { mockClients } from "@/dashboard/mocks/mockData";
import { apiFetch } from "@/dashboard/api/client";
import { format, subDays } from "date-fns";

interface ClientContextType {
  clients: Client[];
  selectedClient: Client;
  setSelectedClient: (client: Client) => void;
  dateRange: DateRange;
  setDateRange: (range: DateRange) => void;
  isLoading: boolean;
}

const ClientContext = createContext<ClientContextType | null>(null);

export function ClientProvider({ children }: { children: ReactNode }) {
  const { data: fetchedClients, isLoading } = useQuery({
    queryKey: ["clients"],
    queryFn: async () => {
      try {
        const result = await apiFetch<Client[]>("/api/clients");
        if (Array.isArray(result) && result.length > 0) return result;
        return mockClients;
      } catch {
        return mockClients;
      }
    },
    retry: 1,
    staleTime: 5 * 60 * 1000,
    placeholderData: mockClients,
  });

  const clients = fetchedClients && fetchedClients.length > 0 ? fetchedClients : mockClients;

  const [selectedClient, setSelectedClient] = useState<Client>(mockClients[0]);
  const [hasInitialized, setHasInitialized] = useState(false);

  useEffect(() => {
    if (!hasInitialized && fetchedClients && fetchedClients.length > 0) {
      setSelectedClient(fetchedClients[0]);
      setHasInitialized(true);
    }
  }, [fetchedClients, hasInitialized]);

  const [dateRange, setDateRange] = useState<DateRange>({
    start_date: format(subDays(new Date(), 30), "yyyy-MM-dd"),
    end_date: format(new Date(), "yyyy-MM-dd"),
  });

  return (
    <ClientContext.Provider
      value={{
        clients,
        selectedClient,
        setSelectedClient,
        dateRange,
        setDateRange,
        isLoading,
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
