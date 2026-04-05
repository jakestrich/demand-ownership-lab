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
      const res = await apiFetch<{ authorize_url: string }>(
        `/api/clients/${clientSlug}/oauth/${platform}/authorize`
      );
      window.location.href = res.authorize_url;
    } catch (err) {
      setIsRedirecting(false);
      toast.error(`Failed to start ${platform} connection. Please try again.`);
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
