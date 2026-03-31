import { useQuery } from "@tanstack/react-query";
import type { Deal, Contact } from "../types/dashboard";
import { mockDeals, mockContacts } from "../mocks/viewMocks";
import { apiFetch } from "../api/client";

export function usePipelineDeals(slug: string) {
  return useQuery<{ data: Deal[]; isMock: boolean }>({
    queryKey: ["pipeline-deals", slug],
    queryFn: async () => {
      try {
        const data = await apiFetch<Deal[]>(`/api/clients/${slug}/deals`);
        return { data, isMock: false };
      } catch {
        return { data: mockDeals, isMock: true };
      }
    },
  });
}

export function usePipelineContacts(slug: string) {
  return useQuery<{ data: Contact[]; isMock: boolean }>({
    queryKey: ["pipeline-contacts", slug],
    queryFn: async () => {
      try {
        const data = await apiFetch<Contact[]>(`/api/clients/${slug}/contacts`);
        return { data, isMock: false };
      } catch {
        return { data: mockContacts, isMock: true };
      }
    },
  });
}
