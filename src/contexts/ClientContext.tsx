import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { useAuth } from "./AuthContext";
import { apiFetch } from "@/api/client";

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
  clientsLoading: boolean;
}

const FALLBACK_CLIENTS: Client[] = [
  { id: "1", name: "Labbit", slug: "labbit" },
];

const ClientContext = createContext<ClientContextType | null>(null);

export function ClientProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin" && !user?.client_slug;

  const [clients, setClients] = useState<Client[]>([]);
  const [clientsLoading, setClientsLoading] = useState(true);
  const [selectedClient, setSelectedClient] = useState<Client>(
    user?.client_slug
      ? { id: "0", name: user.client_slug, slug: user.client_slug }
      : FALLBACK_CLIENTS[0]
  );

  useEffect(() => {
    if (!user) {
      setClientsLoading(false);
      return;
    }

    let cancelled = false;
    (async () => {
      try {
        const res = await apiFetch<{ clients: Array<{ id: number; name: string; slug: string; industry?: string }> }>("/api/clients");
        if (cancelled) return;
        const mapped: Client[] = (res.clients || []).map((c) => ({
          id: String(c.id),
          name: c.name,
          slug: c.slug,
        }));
        if (mapped.length > 0) {
          setClients(mapped);
          // Keep selection valid
          const currentSlug = selectedClient.slug;
          const stillExists = mapped.find((c) => c.slug === currentSlug);
          if (!stillExists) {
            const userMatch = user.client_slug ? mapped.find((c) => c.slug === user.client_slug) : null;
            setSelectedClient(userMatch || mapped[0]);
          }
        } else {
          // Empty response — use fallback
          const fb = user.client_slug
            ? [{ id: "0", name: user.client_slug, slug: user.client_slug }]
            : FALLBACK_CLIENTS;
          setClients(fb);
          setSelectedClient(fb[0]);
        }
      } catch {
        // API failed — fallback to user's own client or hardcoded
        if (!cancelled) {
          const fb = user.client_slug
            ? [{ id: "0", name: user.client_slug, slug: user.client_slug }]
            : FALLBACK_CLIENTS;
          setClients(fb);
          if (!clients.length) setSelectedClient(fb[0]);
        }
      } finally {
        if (!cancelled) setClientsLoading(false);
      }
    })();

    return () => { cancelled = true; };
  }, [user]);

  // Sync selection for non-admin users when user changes
  useEffect(() => {
    if (!isAdmin && user?.client_slug && clients.length > 0) {
      const found = clients.find((c) => c.slug === user.client_slug);
      if (found) setSelectedClient(found);
    }
  }, [user, isAdmin, clients]);

  const visibleClients = isAdmin ? clients : clients.filter((c) => c.slug === user?.client_slug || clients.length <= 1);

  return (
    <ClientContext.Provider value={{ clients: visibleClients, selectedClient, setSelectedClient, isAdmin, clientsLoading }}>
      {children}
    </ClientContext.Provider>
  );
}

export function useClient() {
  const ctx = useContext(ClientContext);
  if (!ctx) throw new Error("useClient must be used within ClientProvider");
  return ctx;
}
