import { supabase } from "@/integrations/supabase/client";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://web-production-08a83.up.railway.app";

export async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const { data: sessionData } = await supabase.auth.getSession();
  const token = sessionData?.session?.access_token;

  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(import.meta.env.VITE_API_ADMIN_KEY ? { "X-Admin-Key": import.meta.env.VITE_API_ADMIN_KEY } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options?.headers,
    },
  });

  if (res.status === 401) {
    window.location.href = "/login";
    throw new Error("Unauthorized");
  }

  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText}`);
  }

  const json = await res.json();
  return json.data !== undefined ? json.data : json;
}
