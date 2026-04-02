import { useState, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ExternalLink, ChevronDown, Radio, Loader2, Users, Send } from "lucide-react";
import { EmptyState } from "../components/EmptyState";
import { MockDataBanner } from "../components/MockDataBanner";
import { OutreachModal } from "../components/OutreachModal";
import { toast } from "sonner";
import type { SignalEvent, DiscoveredAccount, SignalContact } from "../types/dashboard";
import { useSignals } from "../hooks/useSignals";
import { useEnrichSignal, useSendOutreach } from "../hooks/useSignalActions";
import { useClient } from "@/contexts/ClientContext";
import { formatDistanceToNow } from "date-fns";

const SOURCE_COLORS: Record<string, string> = {
  openFDA: "bg-blue-500/20 text-blue-400",
  ClinicalTrials: "bg-purple-500/20 text-purple-400",
  PubMed: "bg-green-500/20 text-green-400",
  "NIH RePORTER": "bg-teal-500/20 text-teal-400",
  "SEC EDGAR": "bg-orange-500/20 text-orange-400",
  Competitor: "bg-red-500/20 text-red-400",
  "Orange Book": "bg-amber-500/20 text-amber-400",
  EMA: "bg-indigo-500/20 text-indigo-400",
  PDUFA: "bg-pink-500/20 text-pink-400",
};

const SOURCES = ["all", "openFDA", "ClinicalTrials", "PubMed", "NIH RePORTER", "SEC EDGAR", "Orange Book", "EMA", "PDUFA", "Competitor"];
const EVENT_TYPES = ["all", "fda_approval", "clinical_trial_update", "publication", "nih_grant", "sec_filing", "patent_expiry", "pdufa_date", "competitor_new_product", "competitor_hiring", "funding_round"];
const STATUS_OPTIONS = ["all", "new", "enriched", "qualified", "pushed_to_crm", "disqualified"];
const STATUS_LABELS: Record<string, string> = { new: "New", enriched: "Enriched", qualified: "Qualified", pushed_to_crm: "In CRM", disqualified: "Disqualified" };
const STATUS_COLORS: Record<string, string> = { new: "bg-blue-500/20 text-blue-400", enriched: "bg-purple-500/20 text-purple-400", qualified: "bg-green-500/20 text-green-400", pushed_to_crm: "bg-primary/20 text-primary", disqualified: "bg-red-500/20 text-red-400" };

function RelevanceBadge({ score }: { score: number }) {
  const color = score > 80 ? "bg-green-500/20 text-green-400" : score >= 50 ? "bg-yellow-500/20 text-yellow-400" : "bg-muted text-muted-foreground";
  return <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold ${color}`}>{score}</span>;
}

function IcpBadge({ score }: { score: number }) {
  const color = score >= 85 ? "bg-green-500/20 text-green-400 border-green-500/30" : score >= 65 ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30" : "bg-muted text-muted-foreground";
  return <Badge variant="outline" className={`${color} text-[10px]`}>{score}</Badge>;
}

function SignalCard({ signal, slug }: { signal: SignalEvent; slug: string }) {
  const [open, setOpen] = useState(false);
  const [contacts, setContacts] = useState<SignalContact[]>([]);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [enriched, setEnriched] = useState(false);
  const [outreachSentCount, setOutreachSentCount] = useState(0);
  const [showOutreachModal, setShowOutreachModal] = useState(false);

  const enrich = useEnrichSignal(slug);
  const sendOutreach = useSendOutreach(slug);

  const handleFindContacts = () => {
    enrich.mutate(signal.id, {
      onSuccess: (result) => {
        setContacts(result.contacts);
        setEnriched(true);
        setOpen(true);
      },
      onError: () => toast.error("Failed to enrich signal"),
    });
  };

  const toggleContact = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    if (selectedIds.size === contacts.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(contacts.map((c) => c.id)));
    }
  };

  const handleSendOutreach = (method: "hubspot_sequence" | "linkedin_connection", message: string) => {
    sendOutreach.mutate(
      {
        signalId: signal.id,
        payload: { contact_ids: Array.from(selectedIds), method, message_template: message },
      },
      {
        onSuccess: () => {
          setOutreachSentCount(selectedIds.size);
          setShowOutreachModal(false);
          setSelectedIds(new Set());
          toast.success(`Outreach sent to ${selectedIds.size} contact${selectedIds.size !== 1 ? "s" : ""}`);
        },
        onError: () => toast.error("Failed to send outreach"),
      }
    );
  };

  return (
    <>
      <Card className="bg-card border-border hover:border-primary/30 transition-colors">
        <CardContent className="p-4 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="outline" className={`${SOURCE_COLORS[signal.source] || "bg-muted text-muted-foreground"} border-transparent text-[10px]`}>
                {signal.source}
              </Badge>
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider">{signal.event_type.replace(/_/g, " ")}</span>
              {outreachSentCount > 0 && (
                <Badge variant="outline" className="bg-green-500/20 text-green-400 border-green-500/30 text-[10px]">
                  <Send className="h-2.5 w-2.5 mr-1" />
                  Outreach sent to {outreachSentCount} contact{outreachSentCount !== 1 ? "s" : ""}
                </Badge>
              )}
            </div>
            <RelevanceBadge score={signal.relevance_score} />
          </div>
          <div>
            <p className="text-sm font-medium">{signal.company_name} {signal.domain && <span className="text-muted-foreground font-normal">· {signal.domain}</span>}</p>
            <p className="text-sm text-muted-foreground mt-1">{signal.summary}</p>
          </div>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>{formatDistanceToNow(new Date(signal.date), { addSuffix: true })}</span>
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="gold"
                className="h-7 text-xs"
                onClick={handleFindContacts}
                disabled={enrich.isPending}
              >
                {enrich.isPending ? (
                  <Loader2 className="h-3 w-3 animate-spin mr-1" />
                ) : (
                  <Users className="h-3 w-3 mr-1" />
                )}
                Find Contacts
              </Button>
              {signal.url && (
                <a href={signal.url} target="_blank" rel="noopener noreferrer" className="hover:text-foreground"><ExternalLink className="h-3.5 w-3.5" /></a>
              )}
              {signal.raw_data && (
                <Collapsible open={open && !enriched} onOpenChange={(v) => !enriched && setOpen(v)}>
                  <CollapsibleTrigger asChild>
                    <button className="hover:text-foreground flex items-center gap-0.5"><ChevronDown className={`h-3.5 w-3.5 transition-transform ${open && !enriched ? "rotate-180" : ""}`} /></button>
                  </CollapsibleTrigger>
                </Collapsible>
              )}
            </div>
          </div>

          {/* Enriched Contacts Table */}
          {enriched && contacts.length > 0 && (
            <div className="mt-3 border border-border rounded-lg overflow-hidden">
              <table className="w-full text-xs">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="p-2 text-left w-8">
                      <Checkbox
                        checked={selectedIds.size === contacts.length && contacts.length > 0}
                        onCheckedChange={toggleAll}
                      />
                    </th>
                    <th className="p-2 text-left font-medium text-muted-foreground">Name</th>
                    <th className="p-2 text-left font-medium text-muted-foreground">Title</th>
                    <th className="p-2 text-left font-medium text-muted-foreground">Email</th>
                    <th className="p-2 text-left font-medium text-muted-foreground">LinkedIn</th>
                    <th className="p-2 text-left font-medium text-muted-foreground">ICP</th>
                  </tr>
                </thead>
                <tbody>
                  {contacts.map((c) => (
                    <tr key={c.id} className="border-t border-border hover:bg-muted/30">
                      <td className="p-2">
                        <Checkbox
                          checked={selectedIds.has(c.id)}
                          onCheckedChange={() => toggleContact(c.id)}
                        />
                      </td>
                      <td className="p-2 font-medium">{c.name}</td>
                      <td className="p-2 text-muted-foreground">{c.title}</td>
                      <td className="p-2 text-muted-foreground">{c.email}</td>
                      <td className="p-2">
                        <a href={c.linkedin_url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Profile</a>
                      </td>
                      <td className="p-2"><IcpBadge score={c.icp_score} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="p-2 flex justify-end border-t border-border bg-muted/30">
                <Button
                  size="sm"
                  variant="gold"
                  className="h-7 text-xs"
                  disabled={selectedIds.size === 0}
                  onClick={() => setShowOutreachModal(true)}
                >
                  <Send className="h-3 w-3 mr-1" />
                  Start Outreach ({selectedIds.size})
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <OutreachModal
        open={showOutreachModal}
        onClose={() => setShowOutreachModal(false)}
        contactCount={selectedIds.size}
        onSend={handleSendOutreach}
        isPending={sendOutreach.isPending}
      />
    </>
  );
}

function AccountCard({ account, onAction }: { account: DiscoveredAccount; onAction: (id: string, action: string) => void }) {
  return (
    <Card className="bg-card border-border">
      <CardContent className="p-3 space-y-2">
        <p className="font-semibold text-sm">{account.company_name}</p>
        <a href={`https://${account.domain}`} target="_blank" rel="noopener noreferrer" className="text-xs text-muted-foreground hover:text-foreground">{account.domain}</a>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className={`${SOURCE_COLORS[account.source] || ""} border-transparent text-[10px]`}>{account.source}</Badge>
          <RelevanceBadge score={account.icp_score} />
          <Badge variant="outline" className={`${STATUS_COLORS[account.status] || ""} border-transparent text-[10px] ml-auto`}>{STATUS_LABELS[account.status]}</Badge>
        </div>
        <div className="flex gap-1.5">
          <Button size="sm" className="h-7 text-xs bg-primary text-primary-foreground hover:bg-primary/90" onClick={() => onAction(account.id, "push_to_crm")}>Push to CRM</Button>
          <Button size="sm" variant="outline" className="h-7 text-xs border-border" onClick={() => onAction(account.id, "add_to_clay")}>Add to Clay</Button>
          <Button size="sm" variant="ghost" className="h-7 text-xs text-red-400 hover:text-red-300" onClick={() => onAction(account.id, "disqualify")}>Disqualify</Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default function Signals() {
  const { selectedClient } = useClient();
  const { data: result, isLoading } = useSignals(selectedClient.slug);
  const signals = result?.data?.signals ?? [];
  const isMock = result?.isMock;

  const [accounts, setAccounts] = useState<DiscoveredAccount[]>([]);
  const [accountsInitialized, setAccountsInitialized] = useState(false);

  // Initialize accounts from API/mock data once loaded
  if (result && !accountsInitialized) {
    setAccounts(result.data?.accounts ?? []);
    setAccountsInitialized(true);
  }

  const [sourceFilter, setSourceFilter] = useState("all");
  const [eventFilter, setEventFilter] = useState("all");
  const [relevanceRange, setRelevanceRange] = useState([0, 100]);
  const [icpRange, setIcpRange] = useState([0, 100]);
  const [accountStatus, setAccountStatus] = useState("all");
  const [visibleCount, setVisibleCount] = useState(10);

  const filtered = useMemo(() => {
    if (!signals) return [];
    return signals.filter((s) => {
      if (sourceFilter !== "all" && s.source !== sourceFilter) return false;
      if (eventFilter !== "all" && s.event_type !== eventFilter) return false;
      if (s.relevance_score < relevanceRange[0] || s.relevance_score > relevanceRange[1]) return false;
      return true;
    });
  }, [signals, sourceFilter, eventFilter, relevanceRange]);

  const filteredAccounts = useMemo(() => {
    return accounts.filter((a) => {
      if (accountStatus !== "all" && a.status !== accountStatus) return false;
      if (a.icp_score < icpRange[0] || a.icp_score > icpRange[1]) return false;
      return true;
    });
  }, [accounts, accountStatus, icpRange]);

  const handleAccountAction = (id: string, action: string) => {
    console.log(`Account action: ${action} for ${id}`);
    if (action === "push_to_crm") {
      setAccounts((prev) => prev.map((a) => a.id === id ? { ...a, status: "pushed_to_crm" as const } : a));
      toast.success("Pushed to CRM");
    } else if (action === "disqualify") {
      setAccounts((prev) => prev.map((a) => a.id === id ? { ...a, status: "disqualified" as const } : a));
      toast.success("Account disqualified");
    } else {
      toast.success("Added to Clay");
    }
  };

  if (isLoading) {
    return <div className="grid grid-cols-1 lg:grid-cols-10 gap-6">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-32 lg:col-span-7" />)}</div>;
  }

  return (
    <div className="space-y-6">
      <MockDataBanner visible={isMock} />
      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <Select value={sourceFilter} onValueChange={setSourceFilter}>
          <SelectTrigger className="w-[160px] bg-card border-border"><SelectValue placeholder="Source" /></SelectTrigger>
          <SelectContent>{SOURCES.map((s) => <SelectItem key={s} value={s}>{s === "all" ? "All Sources" : s}</SelectItem>)}</SelectContent>
        </Select>
        <Select value={eventFilter} onValueChange={setEventFilter}>
          <SelectTrigger className="w-[200px] bg-card border-border"><SelectValue placeholder="Event Type" /></SelectTrigger>
          <SelectContent>{EVENT_TYPES.map((e) => <SelectItem key={e} value={e}>{e === "all" ? "All Events" : e.replace(/_/g, " ")}</SelectItem>)}</SelectContent>
        </Select>
        <div className="flex items-center gap-2 min-w-[200px]">
          <span className="text-xs text-muted-foreground whitespace-nowrap">Relevance: {relevanceRange[0]}–{relevanceRange[1]}</span>
          <Slider min={0} max={100} step={5} value={relevanceRange} onValueChange={setRelevanceRange} className="w-32" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-10 gap-6">
        {/* Signal Feed */}
        <div className="lg:col-span-7 space-y-3">
          {filtered.slice(0, visibleCount).map((s) => (
            <SignalCard key={s.id} signal={s} slug={selectedClient.slug} />
          ))}
          {filtered.length === 0 && (
            <EmptyState
              icon={Radio}
              title="No signals detected"
              description="Enable signal collectors in Settings to start monitoring FDA approvals, clinical trials, and market events."
            />
          )}
          {visibleCount < filtered.length && (
            <div className="text-center">
              <Button variant="outline" className="border-border" onClick={() => setVisibleCount((v) => v + 10)}>Load More</Button>
            </div>
          )}
        </div>

        {/* Discovered Accounts */}
        <div className="lg:col-span-3 space-y-3">
          <h3 className="text-sm font-semibold">Discovered Accounts</h3>
          <div className="flex flex-col gap-2">
            <Select value={accountStatus} onValueChange={setAccountStatus}>
              <SelectTrigger className="bg-card border-border text-xs"><SelectValue placeholder="Status" /></SelectTrigger>
              <SelectContent>{STATUS_OPTIONS.map((s) => <SelectItem key={s} value={s}>{s === "all" ? "All" : STATUS_LABELS[s]}</SelectItem>)}</SelectContent>
            </Select>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground whitespace-nowrap">ICP: {icpRange[0]}–{icpRange[1]}</span>
              <Slider min={0} max={100} step={5} value={icpRange} onValueChange={setIcpRange} />
            </div>
          </div>
          {filteredAccounts.map((a) => <AccountCard key={a.id} account={a} onAction={handleAccountAction} />)}
          {filteredAccounts.length === 0 && <p className="text-xs text-muted-foreground text-center py-4">No accounts match filters.</p>}
        </div>
      </div>
    </div>
  );
}
