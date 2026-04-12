import { AlertTriangle } from "lucide-react";

interface ErrorCardProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorCard({ message, onRetry }: ErrorCardProps) {
  return (
    <div className="bg-card rounded-xl border border-[hsla(38,92%,50%,0.3)] p-4 flex items-start gap-3">
      <AlertTriangle className="h-5 w-5 text-[hsl(var(--warning))] shrink-0 mt-0.5" />
      <div className="flex-1 min-w-0">
        <p className="text-[13px] text-foreground">{message}</p>
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="shrink-0 px-3 py-1.5 text-xs font-semibold rounded-lg border border-[hsla(43,100%,57%,0.35)] text-muted-foreground hover:border-[hsl(var(--gold))] hover:text-[hsl(var(--gold))] hover:bg-[hsla(43,100%,57%,0.1)] transition-colors"
        >
          Retry
        </button>
      )}
    </div>
  );
}
