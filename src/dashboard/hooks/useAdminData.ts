import { useQuery } from "@tanstack/react-query";
import {
  mockAdminClients,
  mockAdminUsers,
  mockCollectors,
  mockSyncStatuses,
  adminKPIs,
  type AdminClient,
  type AdminUser,
  type CollectorStatus,
  type SyncStatus,
} from "../mocks/adminMocks";
import { apiFetch } from "../api/client";

export function useAdminClients() {
  return useQuery<{ data: AdminClient[]; kpis: typeof adminKPIs; isMock: boolean }>({
    queryKey: ["admin-clients"],
    queryFn: async () => {
      try {
        const data = await apiFetch<{ clients: AdminClient[]; kpis: typeof adminKPIs }>("/api/admin/clients");
        return { data: data.clients, kpis: data.kpis, isMock: false };
      } catch {
        return { data: mockAdminClients, kpis: adminKPIs, isMock: true };
      }
    },
  });
}

export function useAdminUsers() {
  return useQuery<{ data: AdminUser[]; isMock: boolean }>({
    queryKey: ["admin-users"],
    queryFn: async () => {
      try {
        const data = await apiFetch<AdminUser[]>("/api/admin/users");
        return { data, isMock: false };
      } catch {
        return { data: mockAdminUsers, isMock: true };
      }
    },
  });
}

export function useAdminSystem() {
  return useQuery<{ data: { collectors: CollectorStatus[]; syncs: SyncStatus[] }; isMock: boolean }>({
    queryKey: ["admin-system"],
    queryFn: async () => {
      try {
        const data = await apiFetch<{ collectors: CollectorStatus[]; syncs: SyncStatus[] }>("/api/admin/system/health");
        return { data, isMock: false };
      } catch {
        return { data: { collectors: mockCollectors, syncs: mockSyncStatuses }, isMock: true };
      }
    },
  });
}
