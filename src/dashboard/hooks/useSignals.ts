import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/api/client";

export interface Signal {
  id: string;
  source: string;
  title: string;
  summary: string;
  url: string;
  relevance_score: number;
  published_at: string;
  fetched_at: string;
}

export interface SignalsResponse {
  slug: string;
  count: number;
  signals: Signal[];
}

export function useSignals(slug: string, source?: string) {
  const params = new URLSearchParams({ limit: "50" });
  if (source && source !== "all") params.set("source", source);

  return useQuery<SignalsResponse>({
    queryKey: ["signals", slug, source],
    queryFn: () => apiFetch<SignalsResponse>(`/api/signals/${slug}?${params}`),
  });
}

export function useRefreshSignals(slug: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => apiFetch<any>(`/api/signals/${slug}/fetch`, { method: "POST" }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["signals", slug] }),
  });
}
