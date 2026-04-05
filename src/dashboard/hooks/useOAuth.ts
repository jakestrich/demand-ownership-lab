import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/dashboard/api/client";
import { toast } from "sonner";

export function useOAuth(clientSlug: string) {
  const [isRedirecting, setIsRedirecting] = useState(false);
  const queryClient = useQueryClient();

  const startOAuth = async (platform: string) => {
    try {
      setIsRedirecting(true);
      console.log("[useOAuth] Starting OAuth for", platform, "client:", clientSlug);
      const res = await apiFetch<{ authorize_url: string }>(
        `/api/clients/${clientSlug}/oauth/${platform}/authorize`
      );
      console.log("[useOAuth] Response:", res);
      
      // Handle both {authorize_url} and nested shapes
      const authorizeUrl = (res as any)?.authorize_url;
      if (!authorizeUrl) {
        console.error("[useOAuth] No authorize_url found in response:", res);
        throw new Error("No authorize_url in response");
      }
      console.log("[useOAuth] Redirecting to:", authorizeUrl);
      window.location.href = authorizeUrl;
    } catch (err: any) {
      console.error("[useOAuth] Error:", err);
      setIsRedirecting(false);
      toast.error(
        err?.message === "Unauthorized"
          ? "Please sign in again to connect integrations."
          : `Could not start connection. Please try again.`
      );
    }
  };

  const disconnect = async (platform: string) => {
    try {
      await apiFetch(`/api/clients/${clientSlug}/oauth/${platform}`, {
        method: "DELETE",
      });
      queryClient.invalidateQueries({ queryKey: ["integrations", clientSlug] });
      toast.success(`${platform} disconnected`);
    } catch {
      toast.error(`Failed to disconnect ${platform}`);
    }
  };

  return { startOAuth, disconnect, isRedirecting };
}
