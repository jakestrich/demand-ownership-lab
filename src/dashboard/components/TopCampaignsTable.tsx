import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Campaign } from "../types/dashboard";

interface TopCampaignsTableProps {
  campaigns: Campaign[];
}

export function TopCampaignsTable({ campaigns }: TopCampaignsTableProps) {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-2">
        <CardTitle className="text-base text-foreground">Top Campaigns</CardTitle>
      </CardHeader>
      <CardContent className="p-0 overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="text-muted-foreground">Campaign</TableHead>
              <TableHead className="text-muted-foreground">Platform</TableHead>
              <TableHead className="text-muted-foreground text-right">Spend</TableHead>
              <TableHead className="text-muted-foreground text-right">Conv.</TableHead>
              <TableHead className="text-muted-foreground text-right">CPA</TableHead>
              <TableHead className="text-muted-foreground text-right">CTR</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {campaigns.map((c) => (
              <TableRow key={c.id} className="border-border cursor-pointer hover:bg-muted/50">
                <TableCell className="text-foreground font-medium text-sm">{c.name}</TableCell>
                <TableCell>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    c.platform === "google"
                      ? "bg-blue-500/10 text-blue-400"
                      : "bg-sky-500/10 text-sky-400"
                  }`}>
                    {c.platform === "google" ? "Google" : "LinkedIn"}
                  </span>
                </TableCell>
                <TableCell className="text-foreground text-right text-sm">${c.spend.toLocaleString()}</TableCell>
                <TableCell className="text-foreground text-right text-sm">{c.conversions}</TableCell>
                <TableCell className="text-foreground text-right text-sm">${c.cpa}</TableCell>
                <TableCell className="text-foreground text-right text-sm">{c.ctr}%</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
