import { useClient } from "@/contexts/ClientContext";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Building2 } from "lucide-react";

export function ClientSelector() {
  const { clients, selectedClient, setSelectedClient } = useClient();

  return (
    <Select
      value={selectedClient.slug}
      onValueChange={(slug) => {
        const client = clients.find((c) => c.slug === slug);
        if (client) setSelectedClient(client);
      }}
    >
      <SelectTrigger className="w-full bg-sidebar-accent border-sidebar-border text-sidebar-accent-foreground">
        <Building2 className="h-4 w-4 mr-2 shrink-0 text-muted-foreground" />
        <SelectValue />
      </SelectTrigger>
      <SelectContent className="bg-popover border-border">
        {clients.map((client) => (
          <SelectItem key={client.slug} value={client.slug}>
            <span className="truncate">{client.name}</span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
