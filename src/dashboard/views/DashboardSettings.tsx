import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Trash2, Plus, UserPlus, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { useClient } from "@/contexts/ClientContext";
import { mockCollectors, mockUsers, mockCompetitors } from "../mocks/viewMocks";
import type { CollectorConfig, UserRecord } from "../types/dashboard";

// ── General Tab ──
function GeneralTab() {
  const { selectedClient } = useClient();
  const navigate = useNavigate();
  const integrations = [
    { name: "Google Ads", connected: true },
    { name: "LinkedIn Ads", connected: true },
    { name: "HubSpot", connected: false },
  ];
  return (
    <div className="space-y-6 max-w-2xl">
      <div className="grid gap-4">
        <div><Label className="text-muted-foreground text-xs">Client Name</Label><p className="font-medium">{selectedClient.name}</p></div>
        <div><Label className="text-muted-foreground text-xs">Slug</Label><p className="font-medium">{selectedClient.slug}</p></div>
        <div>
          <Label className="text-xs">Industry</Label>
          <Input defaultValue={selectedClient.industry} className="mt-1 bg-card border-border max-w-sm" />
        </div>
      </div>
      <div>
        <h3 className="text-sm font-semibold mb-3">Connected Integrations</h3>
        <div className="grid gap-3 sm:grid-cols-3">
          {integrations.map((i) => (
            <Card key={i.name} className="bg-card border-border">
              <CardContent className="p-4 flex flex-col items-center gap-2 text-center">
                <p className="font-medium text-sm">{i.name}</p>
                {i.connected ? (
                  <Badge className="bg-green-500/20 text-green-400 border-transparent">Connected</Badge>
                ) : (
                  <>
                    <Badge variant="secondary" className="text-xs">Not Connected</Badge>
                    <Button size="sm" variant="outline" className="border-border text-xs" onClick={() => { console.log(`Connect ${i.name}`); toast.info(`${i.name} connection flow would open`); }}>Connect</Button>
                  </>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      <div>
        <h3 className="text-sm font-semibold mb-3">Onboarding</h3>
        <Button variant="outline" className="border-border" onClick={() => { localStorage.removeItem("onboarding_complete"); navigate("/app/onboarding"); }}>
          <RotateCcw className="h-4 w-4 mr-1" /> Re-run Onboarding
        </Button>
      </div>
    </div>
  );
}

// ── Notifications Tab ──
function NotificationsTab() {
  const [slackChannel, setSlackChannel] = useState("#dashboard-labbit");
  const [triggers, setTriggers] = useState({
    high_relevance: true,
    ppc_critical: true,
    ppc_warning: false,
    competitive: true,
    stale_deals: true,
    collector_failures: true,
  });
  const [threshold, setThreshold] = useState("80");

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <Label className="text-xs">Slack Channel</Label>
        <Input value={slackChannel} onChange={(e) => setSlackChannel(e.target.value)} className="mt-1 bg-card border-border max-w-sm" />
      </div>
      <div className="space-y-4">
        <h3 className="text-sm font-semibold">Notification Triggers</h3>
        {[
          { key: "high_relevance", label: "High-relevance signals" },
          { key: "ppc_critical", label: "PPC alerts (critical)" },
          { key: "ppc_warning", label: "PPC alerts (warning)" },
          { key: "competitive", label: "Competitive events" },
          { key: "stale_deals", label: "Stale deals" },
          { key: "collector_failures", label: "Collector failures" },
        ].map(({ key, label }) => (
          <div key={key} className="flex items-center justify-between">
            <Label className="text-sm">{label}</Label>
            <Switch checked={triggers[key as keyof typeof triggers]} onCheckedChange={(v) => setTriggers((p) => ({ ...p, [key]: v }))} />
          </div>
        ))}
      </div>
      <div>
        <Label className="text-xs">Relevance score threshold</Label>
        <Input type="number" value={threshold} onChange={(e) => setThreshold(e.target.value)} className="mt-1 bg-card border-border w-24" />
      </div>
      <Button className="bg-primary text-primary-foreground hover:bg-primary/90" onClick={() => { console.log("Save notification prefs", { slackChannel, triggers, threshold }); toast.success("Preferences saved"); }}>Save Preferences</Button>
    </div>
  );
}

// ── Competitors Tab ──
function CompetitorsTab() {
  const [competitors, setCompetitors] = useState(
    mockCompetitors.map((c, i) => ({ id: `comp-${i}`, name: c.name, domain: c.domain, g2_slug: c.name.toLowerCase().replace(/\s/g, "-"), capterra_slug: c.name.toLowerCase().replace(/\s/g, "-") }))
  );

  const update = (id: string, field: string, value: string) => {
    setCompetitors((prev) => prev.map((c) => c.id === id ? { ...c, [field]: value } : c));
  };

  const remove = (id: string) => {
    if (confirm("Remove this competitor?")) setCompetitors((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <div className="space-y-4 max-w-3xl">
      {competitors.map((c) => (
        <div key={c.id} className="flex items-center gap-2">
          <Input value={c.name} onChange={(e) => update(c.id, "name", e.target.value)} placeholder="Name" className="bg-card border-border flex-1" />
          <Input value={c.domain} onChange={(e) => update(c.id, "domain", e.target.value)} placeholder="Domain" className="bg-card border-border flex-1" />
          <Input value={c.g2_slug} onChange={(e) => update(c.id, "g2_slug", e.target.value)} placeholder="G2 Slug" className="bg-card border-border flex-1" />
          <Input value={c.capterra_slug} onChange={(e) => update(c.id, "capterra_slug", e.target.value)} placeholder="Capterra" className="bg-card border-border flex-1" />
          <Button size="icon" variant="ghost" className="text-red-400 hover:text-red-300 flex-shrink-0" onClick={() => remove(c.id)}><Trash2 className="h-4 w-4" /></Button>
        </div>
      ))}
      <Button variant="outline" className="border-border" onClick={() => setCompetitors((prev) => [...prev, { id: `comp-${Date.now()}`, name: "", domain: "", g2_slug: "", capterra_slug: "" }])}>
        <Plus className="h-4 w-4 mr-1" /> Add Competitor
      </Button>
      <div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90" onClick={() => { console.log("Save competitors", competitors); toast.success("Competitors saved"); }}>Save</Button>
      </div>
    </div>
  );
}

// ── Collectors Tab ──
function CollectorsTab() {
  const [collectors, setCollectors] = useState<CollectorConfig[]>(mockCollectors);

  const toggleEnabled = (name: string) => {
    setCollectors((prev) => prev.map((c) => c.name === name ? { ...c, enabled: !c.enabled } : c));
  };

  const setFrequency = (name: string, freq: CollectorConfig["frequency"]) => {
    setCollectors((prev) => prev.map((c) => c.name === name ? { ...c, frequency: freq } : c));
  };

  return (
    <div className="space-y-4 max-w-2xl">
      {collectors.map((c) => (
        <div key={c.name} className="flex items-center justify-between gap-4 py-2">
          <div className="flex-1">
            <p className="text-sm font-medium">{c.name}</p>
            <p className="text-xs text-muted-foreground">{c.description}</p>
          </div>
          <Select value={c.frequency} onValueChange={(v) => setFrequency(c.name, v as CollectorConfig["frequency"])}>
            <SelectTrigger className="w-[100px] bg-card border-border text-xs"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="hourly">Hourly</SelectItem>
              <SelectItem value="daily">Daily</SelectItem>
              <SelectItem value="weekly">Weekly</SelectItem>
            </SelectContent>
          </Select>
          <Switch checked={c.enabled} onCheckedChange={() => toggleEnabled(c.name)} />
        </div>
      ))}
      <Button className="bg-primary text-primary-foreground hover:bg-primary/90" onClick={() => { console.log("Save collectors", collectors); toast.success("Collector settings saved"); }}>Save</Button>
    </div>
  );
}

// ── Users Tab ──
function UsersTab() {
  const [users] = useState<UserRecord[]>(mockUsers);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState("viewer");

  const ROLE_COLORS: Record<string, string> = { admin: "bg-primary/20 text-primary", editor: "bg-blue-500/20 text-blue-400", viewer: "bg-muted text-muted-foreground" };

  return (
    <div className="space-y-4 max-w-2xl">
      <Card className="bg-card border-border">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Last Login</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((u) => (
                <TableRow key={u.id} className="border-border hover:bg-muted/50">
                  <TableCell className="font-medium">{u.name}</TableCell>
                  <TableCell className="text-muted-foreground">{u.email}</TableCell>
                  <TableCell><Badge variant="outline" className={`${ROLE_COLORS[u.role]} border-transparent text-xs`}>{u.role}</Badge></TableCell>
                  <TableCell className="text-muted-foreground text-sm">{new Date(u.last_login).toLocaleDateString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
        <DialogTrigger asChild>
          <Button variant="outline" className="border-border"><UserPlus className="h-4 w-4 mr-1" /> Invite User</Button>
        </DialogTrigger>
        <DialogContent className="bg-card border-border">
          <DialogHeader><DialogTitle>Invite User</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div>
              <Label className="text-xs">Email</Label>
              <Input value={inviteEmail} onChange={(e) => setInviteEmail(e.target.value)} placeholder="user@company.com" className="mt-1 bg-background border-border" />
            </div>
            <div>
              <Label className="text-xs">Role</Label>
              <Select value={inviteRole} onValueChange={setInviteRole}>
                <SelectTrigger className="mt-1 bg-background border-border"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="editor">Editor</SelectItem>
                  <SelectItem value="viewer">Viewer</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90" onClick={() => { console.log("Invite user", { inviteEmail, inviteRole }); toast.success(`Invitation sent to ${inviteEmail}`); setInviteOpen(false); setInviteEmail(""); }}>Send Invite</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function DashboardSettings() {
  return (
    <Tabs defaultValue="general" className="space-y-6">
      <TabsList className="bg-muted">
        <TabsTrigger value="general">General</TabsTrigger>
        <TabsTrigger value="notifications">Notifications</TabsTrigger>
        <TabsTrigger value="competitors">Competitors</TabsTrigger>
        <TabsTrigger value="collectors">Collectors</TabsTrigger>
        <TabsTrigger value="users">Users</TabsTrigger>
      </TabsList>
      <TabsContent value="general"><GeneralTab /></TabsContent>
      <TabsContent value="notifications"><NotificationsTab /></TabsContent>
      <TabsContent value="competitors"><CompetitorsTab /></TabsContent>
      <TabsContent value="collectors"><CollectorsTab /></TabsContent>
      <TabsContent value="users"><UsersTab /></TabsContent>
    </Tabs>
  );
}