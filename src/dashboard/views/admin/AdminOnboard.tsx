import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { BarChart3, Users as UsersIcon, Loader2, Check, X, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { mockCollectors } from "@/dashboard/mocks/adminMocks";
import { motion, AnimatePresence } from "framer-motion";

const industries = ["Lab Informatics", "AI / Drug Discovery", "Biotech", "Pharma", "Diagnostics", "CRO", "Field Service Software", "R&D Software"];
const personas = ["Lab Director", "VP R&D", "Head of Informatics", "CSO", "CTO", "Quality Manager"];
const targetIndustries = ["Diagnostics", "Pharma", "Biotech", "CRO", "Academic", "Medical Device"];

export default function AdminOnboard() {
  const [step, setStep] = useState(1);
  const totalSteps = 5;

  // Step 1
  const [clientName, setClientName] = useState("");
  const [slug, setSlug] = useState("");
  const [industry, setIndustry] = useState("");

  // Step 2
  const [connections, setConnections] = useState({ google: false, linkedin: false, hubspot: false });
  const [connecting, setConnecting] = useState<string | null>(null);

  // Step 3
  const [competitors, setCompetitors] = useState<string[]>([]);
  const [competitorInput, setCompetitorInput] = useState("");
  const [selectedPersonas, setSelectedPersonas] = useState<string[]>([]);
  const [selectedIndustries, setSelectedIndustries] = useState<string[]>([]);

  // Step 4
  const [enabledCollectors, setEnabledCollectors] = useState<Record<string, boolean>>(
    Object.fromEntries(mockCollectors.map((c) => [c.id, true]))
  );

  // Step 5
  const [invites, setInvites] = useState<{ email: string; role: string }[]>([{ email: "", role: "viewer" }]);

  const handleConnect = (platform: string) => {
    setConnecting(platform);
    setTimeout(() => {
      setConnections((prev) => ({ ...prev, [platform]: true }));
      setConnecting(null);
    }, 1500);
  };

  const addCompetitor = () => {
    if (competitorInput.trim() && !competitors.includes(competitorInput.trim())) {
      setCompetitors((prev) => [...prev, competitorInput.trim()]);
      setCompetitorInput("");
    }
  };

  const toggleChip = (value: string, list: string[], setter: React.Dispatch<React.SetStateAction<string[]>>) => {
    setter(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  };

  const handleCreate = () => {
    console.log("Create client:", { clientName, slug, industry, connections, competitors, selectedPersonas, selectedIndustries, enabledCollectors, invites });
    toast.success(`Client "${clientName}" created successfully!`);
    setStep(1);
    setClientName("");
    setSlug("");
    setIndustry("");
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Progress value={(step / totalSteps) * 100} className="h-2" />
      <p className="text-sm text-muted-foreground text-center">Step {step} of {totalSteps}</p>

      <AnimatePresence mode="wait">
        <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }}>
          {step === 1 && (
            <Card className="bg-card border-border">
              <CardHeader><CardTitle>Client Details</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div><Label>Client Name</Label><Input placeholder="e.g. Labbit" value={clientName} onChange={(e) => { setClientName(e.target.value); setSlug(e.target.value.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")); }} className="mt-1" /></div>
                <div><Label>Slug</Label><Input value={slug} onChange={(e) => setSlug(e.target.value)} className="mt-1" /></div>
                <div>
                  <Label>Industry</Label>
                  <Select value={industry} onValueChange={setIndustry}>
                    <SelectTrigger className="mt-1"><SelectValue placeholder="Select industry" /></SelectTrigger>
                    <SelectContent>{industries.map((i) => <SelectItem key={i} value={i}>{i}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          )}

          {step === 2 && (
            <Card className="bg-card border-border">
              <CardHeader><CardTitle>Connect Platforms</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                {[{ key: "google", label: "Google Ads" }, { key: "linkedin", label: "LinkedIn Ads" }, { key: "hubspot", label: "HubSpot" }].map((p) => (
                  <div key={p.key} className="flex items-center justify-between p-4 rounded-lg border border-border">
                    <div className="flex items-center gap-3">
                      <BarChart3 className="h-5 w-5 text-primary" />
                      <span className="font-medium text-foreground">{p.label}</span>
                    </div>
                    {connections[p.key as keyof typeof connections] ? (
                      <Badge className="bg-green-600/20 text-green-400 border-green-600/30"><Check className="h-3 w-3 mr-1" />Connected</Badge>
                    ) : (
                      <Button size="sm" onClick={() => handleConnect(p.key)} disabled={connecting === p.key} className="bg-primary text-primary-foreground hover:bg-primary/90">
                        {connecting === p.key ? <Loader2 className="h-4 w-4 animate-spin" /> : "Connect"}
                      </Button>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {step === 3 && (
            <Card className="bg-card border-border">
              <CardHeader><CardTitle>Market Configuration</CardTitle></CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label>Competitors</Label>
                  <div className="flex gap-2 mt-1">
                    <Input placeholder="competitor.com" value={competitorInput} onChange={(e) => setCompetitorInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addCompetitor()} />
                    <Button size="sm" onClick={addCompetitor} className="bg-primary text-primary-foreground"><Plus className="h-4 w-4" /></Button>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {competitors.map((c) => (
                      <Badge key={c} variant="secondary" className="gap-1">{c}<X className="h-3 w-3 cursor-pointer" onClick={() => setCompetitors((prev) => prev.filter((x) => x !== c))} /></Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <Label>Target Personas</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {personas.map((p) => (
                      <Badge key={p} variant={selectedPersonas.includes(p) ? "default" : "secondary"} className={`cursor-pointer ${selectedPersonas.includes(p) ? "bg-primary text-primary-foreground" : ""}`} onClick={() => toggleChip(p, selectedPersonas, setSelectedPersonas)}>{p}</Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <Label>Target Industries</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {targetIndustries.map((i) => (
                      <Badge key={i} variant={selectedIndustries.includes(i) ? "default" : "secondary"} className={`cursor-pointer ${selectedIndustries.includes(i) ? "bg-primary text-primary-foreground" : ""}`} onClick={() => toggleChip(i, selectedIndustries, setSelectedIndustries)}>{i}</Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {step === 4 && (
            <Card className="bg-card border-border">
              <CardHeader><CardTitle>Enable Collectors</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                {mockCollectors.map((col) => (
                  <div key={col.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                    <span className="text-sm text-foreground">{col.name}</span>
                    <Switch checked={enabledCollectors[col.id]} onCheckedChange={(v) => setEnabledCollectors((prev) => ({ ...prev, [col.id]: v }))} />
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {step === 5 && (
            <Card className="bg-card border-border">
              <CardHeader><CardTitle>Invite Client Users</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                {invites.map((inv, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <Input placeholder="user@company.com" value={inv.email} onChange={(e) => { const next = [...invites]; next[idx].email = e.target.value; setInvites(next); }} className="flex-1" />
                    <Select value={inv.role} onValueChange={(v) => { const next = [...invites]; next[idx].role = v; setInvites(next); }}>
                      <SelectTrigger className="w-28"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="admin">Admin</SelectItem>
                        <SelectItem value="editor">Editor</SelectItem>
                        <SelectItem value="viewer">Viewer</SelectItem>
                      </SelectContent>
                    </Select>
                    {invites.length > 1 && <Button size="icon" variant="ghost" onClick={() => setInvites(invites.filter((_, i) => i !== idx))}><Trash2 className="h-4 w-4" /></Button>}
                  </div>
                ))}
                <Button variant="outline" size="sm" onClick={() => setInvites([...invites, { email: "", role: "viewer" }])}><Plus className="h-4 w-4 mr-1" />Add Another</Button>
              </CardContent>
            </Card>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="flex justify-between">
        {step > 1 ? <Button variant="ghost" onClick={() => setStep(step - 1)} className="text-muted-foreground">Back</Button> : <div />}
        {step < totalSteps ? (
          <Button onClick={() => setStep(step + 1)} className="bg-primary text-primary-foreground hover:bg-primary/90">Continue</Button>
        ) : (
          <Button onClick={handleCreate} className="bg-primary text-primary-foreground hover:bg-primary/90">Create Client</Button>
        )}
      </div>
    </div>
  );
}
