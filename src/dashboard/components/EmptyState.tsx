import { type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  actionPath?: string;
}

export function EmptyState({ icon: Icon, title, description, actionLabel = "Go to Settings", actionPath = "/app/settings" }: EmptyStateProps) {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center py-24 px-6 text-center">
      <Icon className="h-12 w-12 text-muted-foreground mb-4" strokeWidth={1.5} />
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground max-w-md mb-6">{description}</p>
      <Button variant="gold" onClick={() => navigate(actionPath)}>{actionLabel}</Button>
    </div>
  );
}
