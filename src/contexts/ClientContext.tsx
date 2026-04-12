import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { useAuth } from "./AuthContext";

export interface Client {
  id: string;
  name: string;
  slug: string;
}

interface ClientContextType {
  clients: Client[];
  selectedClient: Client;
  setSelectedClient: (c: Client) => void;
  isAdmin: boolean;
}

const AVAILABLE_CLIENTS: Client[] = [
  { id: "1", name: "Labbit", slug: "labbit" },
  { id: "2", name: "Albert Invent", slug: "albert-invent" },
  { id: "3", name: "Artos AI", slug: "artos-ai" },
];

const ClientContext = createContext<ClientContextType | null>(null);

export function ClientProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin" && !user?.client_slug;

  // For non-admin users, scope to their slug
  const userClient = user?.client_slug
    ? AVAILABLE_CLIENTS.find((c) => c.slug === user.client_slug) || { id: "0", name: user.client_slug, slug: user.client_slug }
    : AVAILABLE_CLIENTS[0];

  const [selectedClient, setSelectedClient] = useState<Client>(userClient);

  useEffect(() => {
    if (!isAdmin && user?.client_slug) {
      const found = AVAILABLE_CLIENTS.find((c) => c.slug === user.client_slug);
      if (found) setSelectedClient(found);
    }
  }, [user, isAdmin]);

  const clients = isAdmin ? AVAILABLE_CLIENTS : [userClient];

  return (
    <ClientContext.Provider value={{ clients, selectedClient, setSelectedClient, isAdmin }}>
      {children}
    </ClientContext.Provider>
  );
}

export function useClient() {
  const ctx = useContext(ClientContext);
  if (!ctx) throw new Error("useClient must be used within ClientProvider");
  return ctx;
}
