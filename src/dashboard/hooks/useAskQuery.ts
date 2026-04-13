import { useState, useCallback, useRef } from "react";
import { apiFetch } from "@/api/client";

interface QueryResponse {
  answer: string;
  sources: string[];
  data?: unknown;
}

export function useAskQuery(clientSlug: string) {
  const [answer, setAnswer] = useState<string | null>(null);
  const [sources, setSources] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const ask = useCallback(async (question: string) => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setIsLoading(true);
    setAnswer(null);
    setSources([]);
    setError(null);

    console.log("Sending query:", question);

    const timeout = setTimeout(() => controller.abort(), 30000);

    try {
      const res = await apiFetch<QueryResponse>(`/api/query/${clientSlug}`, {
        method: "POST",
        body: JSON.stringify({ question }),
        signal: controller.signal,
      });
      clearTimeout(timeout);
      console.log("Got response:", res);
      if (controller.signal.aborted) return;
      setAnswer(res.answer);
      setSources(res.sources ?? []);
    } catch (err: any) {
      clearTimeout(timeout);
      console.log("Error:", err);
      if (controller.signal.aborted && err?.name !== "AbortError") return;
      const msg = err?.name === "AbortError"
        ? "Request timed out. Please try again."
        : err?.message?.includes("500")
          ? "AI querying is not yet configured for this client."
          : err?.message || "Unable to connect to server. Check your connection.";
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  }, [clientSlug]);

  const reset = useCallback(() => {
    abortRef.current?.abort();
    setAnswer(null);
    setSources([]);
    setIsLoading(false);
    setError(null);
  }, []);

  return { answer, sources, isLoading, error, ask, reset };
}
