import { AlertTriangle } from "lucide-react";

export function MockDataBanner({ visible }: { visible?: boolean }) {
  if (!visible) return null;

  return (
    <div className="flex items-center gap-2 rounded-lg border border-yellow-500/30 bg-yellow-500/10 px-4 py-2.5 text-sm text-yellow-300">
      <AlertTriangle className="h-4 w-4 flex-shrink-0" />
      <span>Showing sample data — connect integrations in Settings to see real data.</span>
    </div>
  );
}
