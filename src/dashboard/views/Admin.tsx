import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useClient } from "@/contexts/ClientContext";
import { useRefreshSignals } from "../hooks/useSignals";
import { ErrorCard } from "../components/ErrorCard";
import { SkeletonShimmer } from "../components/SkeletonShimmer";
import { RefreshCw, Loader2, Shield } from "lucide-react";
import { apiFetch } from "@/api/client";
import { toast } from "sonner";

interface HealthStatus {
  status: string;
  timestamp?: string;
  database?: string;
}

export default function Admin() {
  const { isAdmin, clients } = useClient();
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [healthLoading, setHealthLoading] = useState(true);
  const [healthError, setHealthError] = useState(false);
  const [refreshingAll, setRefreshingAll] = useState(false);

  useEffect(() => {
    fetchHealth();
  }, []);

  const fetchHealth = async () => {
    setHealthLoading(true);
    setHealthError(false);
    try {
      const res = await apiFetch<HealthStatus>("/api/health");
      setHealth(res);
    } catch {
      setHealthError(true);
    } finally {
      setHealthLoading(false);
    }
  };

  const handleRefreshAll = async () => {
    setRefreshingAll(true);
    try {
      for (const client of clients) {
        await apiFetch(`/api/signals/${client.slug}/fetch`, { method: "POST" });
      }
      toast.success("All client signals refreshed");
    } catch {
      toast.error("Failed to refresh some clients");
    } finally {
      setRefreshingAll(false);
    }
  };

  if (!isAdmin) return <Navigate to="/overview" replace />;

  return (
    <div className="space-y-6">
      {/* Refresh All */}
      <div className="flex justify-end">
        <button
          onClick={handleRefreshAll}
          disabled={refreshingAll}
          className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[hsla(43,100%,57%,0.15)] border border-[hsl(var(--gold))] text-[hsl(var(--gold))] hover:bg-[hsla(43,100%,57%,0.28)] disabled:opacity-50 transition-colors"
        >
          {refreshingAll ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <RefreshCw className="h-3.5 w-3.5" />}
          Refresh All Clients
        </button>
      </div>

      {/* Client Cards */}
      <div>
        <h2 className="text-[16px] font-semibold text-foreground mb-3">Clients</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[14px]">
          {clients.map(client => (
            <ClientCard key={client.slug} slug={client.slug} name={client.name} />
          ))}
        </div>
      </div>

      {/* System Health */}
      <div>
        <h2 className="text-[16px] font-semibold text-foreground mb-3">System Health</h2>
        <div className="bg-card rounded-xl border border-border p-5 space-y-3">
          {healthLoading ? (
            <div className="space-y-2"><SkeletonShimmer className="h-4 w-32" /><SkeletonShimmer className="h-4 w-48" /></div>
          ) : healthError ? (
            <ErrorCard message="Unable to reach API server." onRetry={fetchHealth} />
          ) : (
            <>
              <div className="flex items-center gap-2">
                <span className={`h-2 w-2 rounded-full ${health?.status === "ok" || health?.status === "healthy" ? "bg-[#4ade80] shadow-[0_0_4px_#4ade80]" : "bg-[#EF4444] shadow-[0_0_4px_#EF4444]"}`} />
                <span className="text-[13px] text-foreground font-medium">{health?.status === "ok" || health?.status === "healthy" ? "API Online" : "API Offline"}</span>
              </div>
              {health?.timestamp && (
                <p className="text-[11px] text-muted-foreground">Server time: {health.timestamp}</p>
              )}
              {health?.database && (
                <p className="text-[11px] text-muted-foreground">Database: {health.database}</p>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function ClientCard({ slug, name }: { slug: string; name: string }) {
  const refresh = useRefreshSignals(slug);

  const handleRefresh = () => {
    refresh.mutate(undefined, {
      onSuccess: (res) => toast.success(`${name}: Fetched ${res.total_fetched} signals (${res.new_inserted} new)`),
      onError: () => toast.error(`${name}: Failed to refresh signals`),
    });
  };

  return (
    <div className="bg-card rounded-xl border border-border p-5 hover:border-[hsla(43,100%,57%,0.25)] transition-colors">
      <p className="text-[16px] font-semibold text-foreground">{name}</p>
      <p className="text-[13px] text-muted-foreground mb-4">{slug}</p>
      <button
        onClick={handleRefresh}
        disabled={refresh.isPending}
        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-[hsla(43,100%,57%,0.35)] text-[hsl(var(--gold))] hover:bg-[hsla(43,100%,57%,0.1)] disabled:opacity-50 transition-colors"
      >
        {refresh.isPending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <RefreshCw className="h-3.5 w-3.5" />}
        Refresh Signals
      </button>
    </div>
  );
}
