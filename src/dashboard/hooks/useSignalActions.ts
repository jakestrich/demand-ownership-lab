import { useMutation } from "@tanstack/react-query";
import { apiFetch } from "../api/client";
import { getMockContactsForSignal } from "../mocks/signalContactsMocks";
import type { SignalContact, OutreachRequest } from "../types/dashboard";

export function useEnrichSignal(slug: string) {
  return useMutation({
    mutationFn: async (signalId: string): Promise<{ contacts: SignalContact[]; isMock: boolean }> => {
      try {
        const data = await apiFetch<{ contacts: SignalContact[] }>(
          `/api/clients/${slug}/signals/${signalId}/enrich`,
          { method: "POST" }
        );
        if (data?.contacts?.length) return { contacts: data.contacts, isMock: false };
        return { contacts: getMockContactsForSignal(signalId), isMock: true };
      } catch {
        return { contacts: getMockContactsForSignal(signalId), isMock: true };
      }
    },
  });
}

export function useSendOutreach(slug: string) {
  return useMutation({
    mutationFn: async ({ signalId, payload }: { signalId: string; payload: OutreachRequest }) => {
      try {
        await apiFetch(`/api/clients/${slug}/signals/${signalId}/outreach`, {
          method: "POST",
          body: JSON.stringify(payload),
        });
        return { isMock: false };
      } catch {
        // Mock success after short delay
        await new Promise((r) => setTimeout(r, 800));
        return { isMock: true };
      }
    },
  });
}
