import { useNavigate } from "react-router-dom";
import { Users, DollarSign, GitPullRequest, Radio } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { MockDataBanner } from "@/dashboard/components/MockDataBanner";
import { useAdminClients } from "@/dashboard/hooks/useAdminData";
import { formatDistanceToNow } from "date-fns";

export default function AdminOverview() {
  const navigate = useNavigate();
  const { data: result, isLoading } = useAdminClients();

  if (isLoading || !result) {
    return <div className="space-y-6">{Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-40 w-full" />)}</div>;
  }

  const clients = result.data;
  const kpiData = result.kpis;

  const kpis = [
    { label: "Total Clients", value: kpiData.total_clients, icon: Users, format: (v: number) => v.toString() },
    { label: "Total Spend All Clients", value: kpiData.total_spend, icon: DollarSign, format: (v: number) => `$${v.toLocaleString()}` },
    { label: "Total Pipeline Value", value: kpiData.total_pipeline, icon: GitPullRequest, format: (v: number) => `$${v.toLocaleString()}` },
    { label: "Signals This Week", value: kpiData.signals_this_week, icon: Radio, format: (v: number) => v.toString() },
  ];

  return (
    <div className="space-y-6">
      <MockDataBanner visible={result.isMock} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <Card key={kpi.label} className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{kpi.label}</CardTitle>
              <kpi.icon className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{kpi.format(kpi.value)}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">All Clients</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border">
                  <TableHead className="text-sm font-semibold">Client Name</TableHead>
                  <TableHead className="text-sm font-semibold">Slug</TableHead>
                  <TableHead className="text-sm font-semibold">Industry</TableHead>
                  <TableHead className="text-sm font-semibold">Integrations</TableHead>
                  <TableHead className="text-sm font-semibold">Collectors</TableHead>
                  <TableHead className="text-sm font-semibold">Last Sync</TableHead>
                  <TableHead className="text-sm font-semibold text-right">Spend (Mo)</TableHead>
                  <TableHead className="text-sm font-semibold text-right">Pipeline</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {clients.map((client) => (
                  <TableRow
                    key={client.id}
                    className="border-border cursor-pointer hover:bg-muted/50 transition-colors"
                    onClick={() => navigate("/overview")}
                  >
                    <TableCell className="font-medium text-foreground">{client.name}</TableCell>
                    <TableCell className="text-muted-foreground">{client.slug}</TableCell>
                    <TableCell className="text-muted-foreground">{client.industry}</TableCell>
                    <TableCell>
                      <div className="flex gap-1.5">
                        <Badge variant={client.integrations.google_ads ? "default" : "secondary"} className={client.integrations.google_ads ? "bg-green-600/20 text-green-400 border-green-600/30 text-xs" : "bg-muted text-muted-foreground text-xs"}>GAds</Badge>
                        <Badge variant={client.integrations.linkedin ? "default" : "secondary"} className={client.integrations.linkedin ? "bg-green-600/20 text-green-400 border-green-600/30 text-xs" : "bg-muted text-muted-foreground text-xs"}>LI</Badge>
                        <Badge variant={client.integrations.hubspot ? "default" : "secondary"} className={client.integrations.hubspot ? "bg-green-600/20 text-green-400 border-green-600/30 text-xs" : "bg-muted text-muted-foreground text-xs"}>HS</Badge>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{client.active_collectors}</TableCell>
                    <TableCell className="text-muted-foreground">{formatDistanceToNow(new Date(client.last_sync), { addSuffix: true })}</TableCell>
                    <TableCell className="text-right text-foreground">${client.total_spend.toLocaleString()}</TableCell>
                    <TableCell className="text-right text-foreground">${client.pipeline_value.toLocaleString()}</TableCell>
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
