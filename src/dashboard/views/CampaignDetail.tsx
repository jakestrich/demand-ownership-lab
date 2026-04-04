import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useClient } from "@/contexts/ClientContext";
import { useAuth } from "@/contexts/AuthContext";
import { useCampaignDetail } from "../hooks/useCampaignDetail";
import { MockDataBanner } from "../components/MockDataBanner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { CampaignDailyData } from "../mocks/campaignDetailMocks";

type Metric = "spend" | "conversions" | "cpc" | "ctr";

const metricLabels: Record<Metric, string> = {
  spend: "Spend",
  conversions: "Conversions",
  cpc: "CPC",
  ctr: "CTR",
};

const formatMetric = (value: number, metric: Metric) => {
  switch (metric) {
    case "spend": return `$${value.toLocaleString()}`;
    case "cpc": return `$${value.toFixed(2)}`;
    case "ctr": return `${value.toFixed(2)}%`;
    default: return value.toString();
  }
};

export default function CampaignDetail() {
  const { id } = useParams<{ id: string }>();
  const { selectedClient } = useClient();
  const { role } = useAuth();
  const { data, isLoading } = useCampaignDetail(selectedClient.slug, id || "");
  const canEdit = role !== "viewer";
  const { toast } = useToast();

  const [metric, setMetric] = useState<Metric>("spend");
  const [budgetModalOpen, setBudgetModalOpen] = useState(false);
  const [pauseModalOpen, setPauseModalOpen] = useState(false);
  const [negativeModalOpen, setNegativeModalOpen] = useState(false);
  const [newBudget, setNewBudget] = useState("");
  const [budgetReason, setBudgetReason] = useState("");
  const [pauseReason, setPauseReason] = useState("");
  const [negativeKeyword, setNegativeKeyword] = useState("");
  const [negativeMatchType, setNegativeMatchType] = useState("broad");

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-48 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!data?.data) {
    return (
      <div className="text-center py-16 text-muted-foreground">
        Campaign not found.
        <Link to="/campaigns" className="text-primary underline ml-2">Back to Campaigns</Link>
      </div>
    );
  }

  const { campaign, dailyData, keywords, searchTerms, adChanges } = data.data;

  const handleBudgetSubmit = () => {
    if (!newBudget || !budgetReason) return;
    console.log("Budget change:", { campaignId: id, newBudget, reason: budgetReason });
    toast({ title: "Budget change submitted", description: `New daily budget: $${newBudget}` });
    setBudgetModalOpen(false);
    setNewBudget("");
    setBudgetReason("");
  };

  const handlePauseSubmit = () => {
    const action = campaign.status === "active" ? "paused" : "resumed";
    console.log("Status change:", { campaignId: id, action, reason: pauseReason });
    toast({ title: `Campaign ${action}`, description: `${campaign.name} has been ${action}.` });
    setPauseModalOpen(false);
    setPauseReason("");
  };

  const handleNegativeSubmit = () => {
    if (!negativeKeyword) return;
    console.log("Negative keyword:", { campaignId: id, keyword: negativeKeyword, matchType: negativeMatchType });
    toast({ title: "Negative keyword added", description: `"${negativeKeyword}" (${negativeMatchType})` });
    setNegativeModalOpen(false);
    setNegativeKeyword("");
    setNegativeMatchType("broad");
  };

  const qualityScoreColor = (score: number) => {
    if (score >= 8) return "text-green-400";
    if (score >= 5) return "text-yellow-400";
    return "text-red-400";
  };

  const statusColor = (s: string) =>
    s === "applied" ? "bg-green-500/20 text-green-400 border-green-500/30" :
    s === "pending" ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30" :
    "bg-red-500/20 text-red-400 border-red-500/30";

  return (
    <div className="space-y-6">
      <MockDataBanner visible={data.isMock} />
      {/* Breadcrumb */}
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/campaigns" className="flex items-center gap-1">
                <ArrowLeft className="h-3 w-3" />
                Campaigns
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator><ChevronRight className="h-3 w-3" /></BreadcrumbSeparator>
          <BreadcrumbItem>
            <BreadcrumbPage>{campaign.name}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-2xl font-bold">{campaign.name}</h1>
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="border-border">
              {campaign.platform === "google" ? "Google Ads" : "LinkedIn Ads"}
            </Badge>
            <Badge className={campaign.status === "active" ? "bg-green-500/20 text-green-400 border-green-500/30" : "bg-muted text-muted-foreground"}>
              <span className={`inline-block w-2 h-2 rounded-full mr-1.5 ${campaign.status === "active" ? "bg-green-400" : "bg-muted-foreground"}`} />
              {campaign.status === "active" ? "Active" : "Paused"}
            </Badge>
            <span className="text-sm text-muted-foreground">${campaign.budget}/day</span>
          </div>
        </div>
        {canEdit && (
          <div className="flex gap-2">
            <Button variant="gold-outline" size="sm" onClick={() => setBudgetModalOpen(true)}>Adjust Budget</Button>
            <Button variant="gold-outline" size="sm" onClick={() => setPauseModalOpen(true)}>
              {campaign.status === "active" ? "Pause Campaign" : "Resume Campaign"}
            </Button>
            <Button variant="gold-outline" size="sm" onClick={() => setNegativeModalOpen(true)}>Add Negative Keyword</Button>
          </div>
        )}
      </div>

      {/* Performance Chart */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">Performance</CardTitle>
            <div className="flex gap-1">
              {(Object.keys(metricLabels) as Metric[]).map((m) => (
                <Button key={m} variant={metric === m ? "gold" : "ghost"} size="sm" className="text-xs h-7 px-3" onClick={() => setMetric(m)}>
                  {metricLabels[m]}
                </Button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={dailyData}>
              <defs>
                <linearGradient id="detailGold" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FFC425" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#FFC425" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} tickFormatter={(d: string) => d.slice(5)} />
              <YAxis stroke="hsl(var(--muted-foreground))" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} tickFormatter={(v: number) => formatMetric(v, metric)} />
              <Tooltip
                contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12, color: "hsl(var(--foreground))", fontSize: "12px" }}
                formatter={(value: number) => [formatMetric(value, metric), metricLabels[metric]]}
                labelFormatter={(l: string) => `Date: ${l}`}
              />
              <Area type="monotone" dataKey={metric} stroke="#FFC425" fill="url(#detailGold)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Keywords Table */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-base">Keywords</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead>Keyword</TableHead>
                <TableHead>Match Type</TableHead>
                <TableHead>QS</TableHead>
                <TableHead className="text-right">Spend</TableHead>
                <TableHead className="text-right">Impr.</TableHead>
                <TableHead className="text-right">Clicks</TableHead>
                <TableHead className="text-right">Conv.</TableHead>
                <TableHead className="text-right">CPC</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {keywords.sort((a, b) => b.spend - a.spend).map((kw) => (
                <TableRow key={kw.id} className="border-border">
                  <TableCell className="font-medium">{kw.keyword}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-xs capitalize border-border">{kw.match_type}</Badge>
                  </TableCell>
                  <TableCell className={qualityScoreColor(kw.quality_score)}>{kw.quality_score}</TableCell>
                  <TableCell className="text-right">${kw.spend.toLocaleString()}</TableCell>
                  <TableCell className="text-right">{kw.impressions.toLocaleString()}</TableCell>
                  <TableCell className="text-right">{kw.clicks.toLocaleString()}</TableCell>
                  <TableCell className="text-right">{kw.conversions}</TableCell>
                  <TableCell className="text-right">${kw.cpc.toFixed(2)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Search Terms Table */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-base">Search Terms</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead>Search Term</TableHead>
                <TableHead>Matched Keyword</TableHead>
                <TableHead className="text-right">Spend</TableHead>
                <TableHead className="text-right">Impr.</TableHead>
                <TableHead className="text-right">Clicks</TableHead>
                <TableHead className="text-right">Conv.</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {searchTerms.sort((a, b) => b.spend - a.spend).map((st) => (
                <TableRow key={st.id} className="border-border">
                  <TableCell className="font-medium">{st.search_term}</TableCell>
                  <TableCell className="text-muted-foreground">{st.matched_keyword}</TableCell>
                  <TableCell className="text-right">${st.spend.toLocaleString()}</TableCell>
                  <TableCell className="text-right">{st.impressions.toLocaleString()}</TableCell>
                  <TableCell className="text-right">{st.clicks.toLocaleString()}</TableCell>
                  <TableCell className="text-right">{st.conversions}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Change History */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-base">Change History</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead>Date</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Old Value</TableHead>
                <TableHead>New Value</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Requested By</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {adChanges.map((ac) => (
                <TableRow key={ac.id} className="border-border">
                  <TableCell className="text-muted-foreground">{new Date(ac.requested_at).toLocaleDateString()}</TableCell>
                  <TableCell className="capitalize">{ac.change_type.replace("_", " ")}</TableCell>
                  <TableCell className="text-muted-foreground">{ac.old_value}</TableCell>
                  <TableCell>{ac.new_value}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`text-xs ${statusColor(ac.status)}`}>{ac.status}</Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{ac.requested_by}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Adjust Budget Modal */}
      <Dialog open={budgetModalOpen} onOpenChange={setBudgetModalOpen}>
        <DialogContent className="bg-card border-border">
          <DialogHeader>
            <DialogTitle>Adjust Daily Budget</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <p className="text-sm text-muted-foreground">Current budget: <span className="text-foreground font-medium">${campaign.budget}/day</span></p>
            <div className="space-y-2">
              <Label>New Budget ($)</Label>
              <Input type="number" value={newBudget} onChange={(e) => setNewBudget(e.target.value)} placeholder="Enter new daily budget" />
            </div>
            <div className="space-y-2">
              <Label>Reason *</Label>
              <Textarea value={budgetReason} onChange={(e) => setBudgetReason(e.target.value)} placeholder="Why are you adjusting the budget?" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setBudgetModalOpen(false)}>Cancel</Button>
            <Button variant="gold" onClick={handleBudgetSubmit} disabled={!newBudget || !budgetReason}>Submit Change</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Pause/Resume Modal */}
      <Dialog open={pauseModalOpen} onOpenChange={setPauseModalOpen}>
        <DialogContent className="bg-card border-border">
          <DialogHeader>
            <DialogTitle>{campaign.status === "active" ? "Pause Campaign" : "Resume Campaign"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <p className="text-sm text-muted-foreground">
              Are you sure you want to {campaign.status === "active" ? "pause" : "resume"} <span className="text-foreground font-medium">{campaign.name}</span>?
            </p>
            <div className="space-y-2">
              <Label>Reason (optional)</Label>
              <Textarea value={pauseReason} onChange={(e) => setPauseReason(e.target.value)} placeholder="Add a note..." />
            </div>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setPauseModalOpen(false)}>Cancel</Button>
            <Button variant="gold" onClick={handlePauseSubmit}>Confirm</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Negative Keyword Modal */}
      <Dialog open={negativeModalOpen} onOpenChange={setNegativeModalOpen}>
        <DialogContent className="bg-card border-border">
          <DialogHeader>
            <DialogTitle>Add Negative Keyword</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>Keyword</Label>
              <Input value={negativeKeyword} onChange={(e) => setNegativeKeyword(e.target.value)} placeholder="Enter keyword" />
            </div>
            <div className="space-y-2">
              <Label>Match Type</Label>
              <RadioGroup value={negativeMatchType} onValueChange={setNegativeMatchType}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="broad" id="broad" />
                  <Label htmlFor="broad">Broad</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="phrase" id="phrase" />
                  <Label htmlFor="phrase">Phrase</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="exact" id="exact" />
                  <Label htmlFor="exact">Exact</Label>
                </div>
              </RadioGroup>
            </div>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setNegativeModalOpen(false)}>Cancel</Button>
            <Button variant="gold" onClick={handleNegativeSubmit} disabled={!negativeKeyword}>Add Keyword</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
