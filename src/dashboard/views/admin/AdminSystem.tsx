import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { MockDataBanner } from "@/dashboard/components/MockDataBanner";
import { useAdminSystem } from "@/dashboard/hooks/useAdminData";
import { formatDistanceToNow } from "date-fns";

const collectorStatusStyles: Record<string, string> = {
  running: "bg-green-600/20 text-green-400 border-green-600/30",
  idle: "bg-muted text-muted-foreground",
  error: "bg-red-600/20 text-red-400 border-red-600/30",
};

const syncStatusStyles: Record<string, string> = {
  success: "bg-green-600/20 text-green-400 border-green-600/30",
  error: "bg-red-600/20 text-red-400 border-red-600/30",
  running: "bg-blue-600/20 text-blue-400 border-blue-600/30",
};

export default function AdminSystem() {
  const { data: result, isLoading } = useAdminSystem();

  if (isLoading || !result) {
    return <div className="space-y-6">{Array.from({ length: 2 }).map((_, i) => <Skeleton key={i} className="h-60 w-full" />)}</div>;
  }

  const { collectors, syncs } = result.data;

  return (
    <div className="space-y-6">
      <MockDataBanner visible={result.isMock} />
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Collector Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border">
                  <TableHead className="text-sm font-semibold">Collector</TableHead>
                  <TableHead className="text-sm font-semibold">Last Run</TableHead>
                  <TableHead className="text-sm font-semibold">Next Run</TableHead>
                  <TableHead className="text-sm font-semibold text-right">Events (24h)</TableHead>
                  <TableHead className="text-sm font-semibold text-right">Errors (24h)</TableHead>
                  <TableHead className="text-sm font-semibold">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {collectors.map((col) => (
                  <TableRow key={col.id} className="border-border">
                    <TableCell className="font-medium text-foreground">{col.name}</TableCell>
                    <TableCell className="text-muted-foreground">{formatDistanceToNow(new Date(col.last_run), { addSuffix: true })}</TableCell>
                    <TableCell className="text-muted-foreground">{formatDistanceToNow(new Date(col.next_run), { addSuffix: true })}</TableCell>
                    <TableCell className="text-right text-foreground">{col.events_24h}</TableCell>
                    <TableCell className="text-right">
                      <span className={col.errors_24h > 0 ? "text-red-400" : "text-muted-foreground"}>{col.errors_24h}</span>
                    </TableCell>
                    <TableCell>
                      <Badge className={`${collectorStatusStyles[col.status]} text-xs capitalize`}>
                        {col.status === "running" && <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-400 mr-1.5 animate-pulse" />}
                        {col.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Sync Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border">
                  <TableHead className="text-sm font-semibold">Client</TableHead>
                  <TableHead className="text-sm font-semibold">Sync Type</TableHead>
                  <TableHead className="text-sm font-semibold">Last Run</TableHead>
                  <TableHead className="text-sm font-semibold">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {syncs.map((sync) => (
                  <TableRow key={sync.id} className="border-border">
                    <TableCell className="font-medium text-foreground">{sync.client_name}</TableCell>
                    <TableCell className="text-muted-foreground">{sync.sync_type}</TableCell>
                    <TableCell className="text-muted-foreground">{formatDistanceToNow(new Date(sync.last_run), { addSuffix: true })}</TableCell>
                    <TableCell>
                      <Badge className={`${syncStatusStyles[sync.status]} text-xs capitalize`}>{sync.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
