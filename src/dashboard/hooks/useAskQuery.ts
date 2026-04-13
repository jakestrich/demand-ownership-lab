import { useState, useCallback, useRef } from "react";
import { apiFetch } from "@/dashboard/api/client";

interface QueryResponse {
  answer: string;
  sources: string[];
  data?: unknown;
}

interface AskQueryState {
  answer: string | null;
  sources: string[];
  isLoading: boolean;
  error: string | null;
}

export function useAskQuery(clientSlug: string) {
  const [state, setState] = useState<AskQueryState>({
    answer: null,
    sources: [],
    isLoading: false,
    error: null,
  });
  const abortRef = useRef<AbortController | null>(null);

  const ask = useCallback(async (question: string) => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setState({ answer: null, sources: [], isLoading: true, error: null });

    const timeout = setTimeout(() => controller.abort(), 15000);

    try {
      const res = await apiFetch<QueryResponse>(`/api/query/${clientSlug}`, {
        method: "POST",
        body: JSON.stringify({ question }),
        signal: controller.signal,
      });
      clearTimeout(timeout);
      if (controller.signal.aborted) return;
      setState({ answer: res.answer, sources: res.sources ?? [], isLoading: false, error: null });
    } catch (err: any) {
      clearTimeout(timeout);
      if (controller.signal.aborted && err?.name !== "AbortError") return;
      const msg = err?.name === "AbortError"
        ? "Request timed out. Please try again."
        : err?.message?.includes("500")
          ? "AI querying is not yet configured for this client."
          : err?.message || "Unable to connect to server. Check your connection.";
      setState({ answer: null, sources: [], isLoading: false, error: msg });
    }
  }, [clientSlug]);

  const reset = useCallback(() => {
    abortRef.current?.abort();
    setState({ answer: null, sources: [], isLoading: false, error: null });
  }, []);

  return { ...state, ask, reset };
}
