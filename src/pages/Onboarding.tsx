import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { BarChart3, Users, Radio, Swords, Check, Loader2, X, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

/* ─── Animated Counter ─── */
function CountUp({ target, duration = 2000 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const start = Date.now();
    const tick = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [target, duration]);
  return <>{count}</>;
}

/* ─── Multi-select chips ─── */
function ChipSelect({ options, selected, onChange }: { options: string[]; selected: string[]; onChange: (v: string[]) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const active = selected.includes(opt);
        return (
          <button
            key={opt}
            onClick={() => onChange(active ? selected.filter((s) => s !== opt) : [...selected, opt])}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${active ? "bg-[hsl(var(--gold))] text-[hsl(var(--brown))]" : "bg-[hsl(24,15%,22%)] text-[hsl(0,0%,80%)] hover:bg-[hsl(24,15%,26%)]"}`}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}

/* ─── Step 1: Welcome ─── */
function StepWelcome({ onNext }: { onNext: () => void }) {
  return (
    <div className="text-center space-y-8">
      {/* Ambient gradient circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-[600px] h-[600px] rounded-full opacity-[0.04] bg-[hsl(var(--gold))] blur-[120px] -top-40 -left-40 animate-[pulse_8s_ease-in-out_infinite]" />
        <div className="absolute w-[400px] h-[400px] rounded-full opacity-[0.03] bg-[hsl(var(--gold))] blur-[100px] -bottom-20 -right-20 animate-[pulse_10s_ease-in-out_infinite_2s]" />
      </div>
      <div className="relative space-y-4">
        <h1 className="text-3xl md:text-4xl font-bold text-white">Welcome to Growth Bio</h1>
        <p className="text-[hsl(var(--muted-foreground))] text-lg">
          Let's get your growth intelligence dashboard live in under 3 minutes.
        </p>
      </div>
      <div className="relative">
        <p className="text-2xl font-semibold text-[hsl(var(--gold))]">Labbit</p>
      </div>
      <Button onClick={onNext} className="bg-[hsl(var(--gold))] text-[hsl(var(--brown))] hover:bg-[hsl(var(--gold-hover))] font-semibold px-8 py-3 text-base">
        Get Started
      </Button>
    </div>
  );
}

/* ─── Connection Card (OAuth) ─── */
function ConnectionCard({
  icon: Icon,
  name,
  platform,
  connected,
  onConnect,
  isRedirecting,
}: {
  icon: React.ElementType;
  name: string;
  platform: string;
  connected: boolean;
  onConnect: (platform: string) => void;
  isRedirecting: boolean;
}) {
  return (
    <motion.div layout className="bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-xl p-5 flex flex-col items-center gap-3 text-center min-h-[180px] justify-center">
      <AnimatePresence mode="wait">
        {connected ? (
          <motion.div key="done" initial={{ rotateY: 90, opacity: 0 }} animate={{ rotateY: 0, opacity: 1 }} className="flex flex-col items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
              <CheckCircle2 className="h-5 w-5 text-green-400" />
            </div>
            <p className="font-medium text-sm text-white">{name}</p>
            <Badge className="bg-green-500/20 text-green-400 border-transparent text-xs">Connected</Badge>
          </motion.div>
        ) : (
          <motion.div key="idle" exit={{ rotateY: -90, opacity: 0 }} className="flex flex-col items-center gap-3">
            <Icon className="h-8 w-8 text-[hsl(var(--gold))]" />
            <p className="font-medium text-sm text-white">{name}</p>
            <Badge variant="secondary" className="text-xs bg-[hsl(var(--muted))] text-[hsl(var(--muted-foreground))]">Not connected</Badge>
            <Button
              size="sm"
              disabled={isRedirecting}
              onClick={() => onConnect(platform)}
              className="bg-[hsl(var(--gold))] text-[hsl(var(--brown))] hover:bg-[hsl(var(--gold-hover))] text-xs"
            >
              {isRedirecting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Connect"}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ─── Step 2: Connect Platforms ─── */
function StepConnect({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  const [integrations, setIntegrations] = useState<Record<string, boolean>>({});
  const [isRedirecting, setIsRedirecting] = useState(false);

  useEffect(() => {
    const slug = localStorage.getItem("selected_client_slug") || "labbit";
    import("@/dashboard/api/client").then(({ apiFetch }) => {
      apiFetch<Record<string, { connected: boolean }>>(`/api/clients/${slug}/integrations/status`)
        .then((res) => {
          const map: Record<string, boolean> = {};
          for (const [k, v] of Object.entries(res)) map[k] = v.connected;
          setIntegrations(map);
        })
        .catch(() => {});
    });
  }, []);

  const handleConnect = async (platform: string) => {
    const slug = localStorage.getItem("selected_client_slug") || "labbit";
    setIsRedirecting(true);
    try {
      const { apiFetch } = await import("@/dashboard/api/client");
      const res = await apiFetch<{ authorize_url: string }>(`/api/clients/${slug}/oauth/${platform}/authorize`);
      window.location.href = res.authorize_url;
    } catch {
      setIsRedirecting(false);
    }
  };

  const platforms = [
    { icon: BarChart3, name: "Google Ads", platform: "google_ads" },
    { icon: BarChart3, name: "LinkedIn Ads", platform: "linkedin" },
    { icon: Users, name: "HubSpot", platform: "hubspot" },
  ];

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-white">Connect Your Ad Platforms & CRM</h2>
        <p className="text-[hsl(var(--muted-foreground))]">One click each. We'll pull your data automatically.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {platforms.map((p) => (
          <ConnectionCard
            key={p.platform}
            icon={p.icon}
            name={p.name}
            platform={p.platform}
            connected={!!integrations[p.platform]}
            onConnect={handleConnect}
            isRedirecting={isRedirecting}
          />
        ))}
      </div>
      <p className="text-xs text-center text-[hsl(var(--muted-foreground))]">You can always connect these later from Settings</p>
      <div className="flex items-center justify-between pt-4">
        <button onClick={onBack} className="text-sm text-[hsl(var(--muted-foreground))] hover:text-white transition-colors">Back</button>
        <div className="flex items-center gap-4">
          <button onClick={onNext} className="text-sm text-[hsl(var(--muted-foreground))] hover:text-white transition-colors">Skip for now</button>
          <Button onClick={onNext} className="bg-[hsl(var(--gold))] text-[hsl(var(--brown))] hover:bg-[hsl(var(--gold-hover))] font-semibold">Continue</Button>
        </div>
      </div>
    </div>
  );
}

/* ─── Step 3: Configure Market ─── */
function StepMarket({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  const suggestions = ["labvantage.com", "labware.com", "benchling.com", "sapiosciences.com"];
  const [competitors, setCompetitors] = useState([
    { name: "LabVantage", signals: 8 },
    { name: "Benchling", signals: 14 },
  ]);
  const [input, setInput] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [personas, setPersonas] = useState(["Lab Director", "VP R&D"]);
  const [industries, setIndustries] = useState(["Biotech", "Pharma"]);
  const [companySize, setCompanySize] = useState("200-1000");
  const [scanning, setScanning] = useState<"idle" | "scanning" | "done">("idle");
  const [signalCount, setSignalCount] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setScanning("scanning"), 500);
    const timer2 = setTimeout(() => setScanning("done"), 2500);
    return () => { clearTimeout(timer); clearTimeout(timer2); };
  }, []);

  useEffect(() => {
    if (scanning === "done") {
      const start = Date.now();
      const tick = () => {
        const p = Math.min((Date.now() - start) / 3000, 1);
        setSignalCount(Math.floor(p * 127));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  }, [scanning]);

  const addCompetitor = (name: string) => {
    const clean = name.replace(".com", "").replace(/^\w/, (c) => c.toUpperCase());
    if (!competitors.find((c) => c.name.toLowerCase() === clean.toLowerCase())) {
      setCompetitors((prev) => [...prev, { name: clean, signals: Math.floor(Math.random() * 15) + 3 }]);
    }
    setInput("");
    setShowSuggestions(false);
  };

  const filtered = suggestions.filter((s) => s.includes(input.toLowerCase()) && input.length > 0);

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-white">Tell Us About Your Market</h2>
      </div>

      {/* Competitors */}
      <div className="space-y-3">
        <label className="text-sm font-medium text-white">Who are your competitors?</label>
        <div className="relative">
          <Input
            value={input}
            onChange={(e) => { setInput(e.target.value); setShowSuggestions(true); }}
            onFocus={() => input.length > 0 && setShowSuggestions(true)}
            placeholder="Add competitor domain…"
            className="bg-[hsl(var(--card))] border-[hsl(var(--border))] text-white"
            onKeyDown={(e) => { if (e.key === "Enter" && input) addCompetitor(input); }}
          />
          {showSuggestions && filtered.length > 0 && (
            <div className="absolute z-10 top-full mt-1 w-full bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-lg overflow-hidden">
              {filtered.map((s) => (
                <button key={s} onClick={() => addCompetitor(s)} className="w-full text-left px-3 py-2 text-sm text-white hover:bg-[hsl(var(--muted))] transition-colors">{s}</button>
              ))}
            </div>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {competitors.map((c) => (
            <div key={c.name} className="space-y-1">
              <div className="flex items-center gap-1 bg-[hsl(var(--muted))] rounded-full px-3 py-1">
                <span className="text-xs text-white">{c.name}</span>
                <button onClick={() => setCompetitors((prev) => prev.filter((x) => x.name !== c.name))} className="text-[hsl(var(--muted-foreground))] hover:text-white">
                  <X className="h-3 w-3" />
                </button>
              </div>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[10px] text-[hsl(var(--muted-foreground))] flex items-center gap-1 px-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[hsl(var(--gold))] animate-pulse" />
                Found <CountUp target={c.signals} duration={1000} /> signals in last 30 days
              </motion.p>
            </div>
          ))}
        </div>
      </div>

      {/* ICP */}
      <div className="space-y-4">
        <label className="text-sm font-medium text-white">Who is your ideal customer?</label>
        <div className="space-y-3">
          <div>
            <p className="text-xs text-[hsl(var(--muted-foreground))] mb-2">Target personas</p>
            <ChipSelect options={["Lab Director", "VP R&D", "Head of Informatics", "CSO", "CTO", "Quality Manager"]} selected={personas} onChange={setPersonas} />
          </div>
          <div>
            <p className="text-xs text-[hsl(var(--muted-foreground))] mb-2">Target industries</p>
            <ChipSelect options={["Diagnostics", "Pharma", "Biotech", "CRO", "Academic", "Medical Device"]} selected={industries} onChange={setIndustries} />
          </div>
          <div>
            <p className="text-xs text-[hsl(var(--muted-foreground))] mb-2">Company size</p>
            <Select value={companySize} onValueChange={setCompanySize}>
              <SelectTrigger className="w-full bg-[hsl(var(--card))] border-[hsl(var(--border))] text-white max-w-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {["1-50", "50-200", "200-1000", "1000-5000", "5000+"].map((s) => (
                  <SelectItem key={s} value={s}>{s} employees</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Scanning indicator */}
      <div className="flex items-center gap-2 py-2">
        <span className="w-2 h-2 rounded-full bg-[hsl(var(--gold))] animate-pulse" />
        <p className="text-sm text-[hsl(var(--muted-foreground))]">
          {scanning === "done" ? <><span className="text-[hsl(var(--gold))] font-semibold">{signalCount}</span> relevant signals found</> : "Scanning 8 biotech intelligence sources…"}
        </p>
      </div>

      <div className="flex items-center justify-between pt-2">
        <button onClick={onBack} className="text-sm text-[hsl(var(--muted-foreground))] hover:text-white transition-colors">Back</button>
        <Button onClick={onNext} className="bg-[hsl(var(--gold))] text-[hsl(var(--brown))] hover:bg-[hsl(var(--gold-hover))] font-semibold">Continue</Button>
      </div>
    </div>
  );
}

/* ─── Step 4: Dashboard Ready ─── */
function StepReady({ onBack }: { onBack: () => void }) {
  const navigate = useNavigate();

  useEffect(() => {
    confetti({ particleCount: 120, spread: 70, origin: { y: 0.6 }, colors: ["#FFC425", "#FFFFFF", "#2F241D"] });
  }, []);

  const finish = () => {
    localStorage.setItem("onboarding_complete", "true");
    navigate("/overview");
  };

  const stats = [
    { icon: BarChart3, label: "campaigns synced", value: 12 },
    { icon: Users, label: "contacts imported", value: 847 },
    { icon: Radio, label: "market signals found", value: 127 },
    { icon: Swords, label: "competitors tracked", value: 4 },
  ];

  return (
    <div className="space-y-8 text-center">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-white">Your Dashboard is Live</h2>
        <p className="text-[hsl(var(--muted-foreground))]">We've already started monitoring your market.</p>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-xl p-5 space-y-2">
            <s.icon className="h-6 w-6 text-[hsl(var(--gold))] mx-auto" />
            <p className="text-2xl font-bold text-white"><CountUp target={s.value} /></p>
            <p className="text-xs text-[hsl(var(--muted-foreground))]">{s.label}</p>
          </div>
        ))}
      </div>
      <div className="space-y-4">
        <Button onClick={finish} className="bg-[hsl(var(--gold))] text-[hsl(var(--brown))] hover:bg-[hsl(var(--gold-hover))] font-semibold px-8 py-3 text-base w-full sm:w-auto">
          Enter Your Dashboard
        </Button>
        <p className="text-xs text-[hsl(var(--muted-foreground))] max-w-md mx-auto leading-relaxed">
          Growth Bio is now monitoring FDA approvals, clinical trials, patent expirations, competitive moves, and 4 more intelligence sources for your market. You'll receive alerts in Slack and weekly briefings every Monday.
        </p>
      </div>
      <button onClick={onBack} className="text-sm text-[hsl(var(--muted-foreground))] hover:text-white transition-colors">Back</button>
    </div>
  );
}

/* ─── Main Onboarding Wizard ─── */
const stepVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 80 : -80, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -80 : 80, opacity: 0 }),
};

export default function Onboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    if (localStorage.getItem("onboarding_complete") === "true") {
      navigate("/overview", { replace: true });
    }
  }, [navigate]);

  const next = useCallback(() => { setDirection(1); setStep((s) => Math.min(s + 1, 3)); }, []);
  const back = useCallback(() => { setDirection(-1); setStep((s) => Math.max(s - 1, 0)); }, []);

  const progressValue = ((step + 1) / 4) * 100;

  const steps = [
    <StepWelcome key="welcome" onNext={next} />,
    <StepConnect key="connect" onNext={next} onBack={back} />,
    <StepMarket key="market" onNext={next} onBack={back} />,
    <StepReady key="ready" onBack={back} />,
  ];

  return (
    <div className="dashboard min-h-screen bg-[hsl(var(--background))] flex flex-col items-center px-4 py-8">
      {/* Logo */}
      <img src="/growthbio-logo-white.png" alt="Growth Bio" className="h-8 object-contain mb-6" />

      {/* Progress */}
      <div className="w-full max-w-[640px] mb-8">
        <Progress value={progressValue} className="h-1.5 bg-[hsl(var(--muted))]" />
        <div className="flex justify-between mt-2">
          {["Welcome", "Connect", "Market", "Ready"].map((label, i) => (
            <span key={label} className={`text-[10px] ${i <= step ? "text-[hsl(var(--gold))]" : "text-[hsl(var(--muted-foreground))]"}`}>{label}</span>
          ))}
        </div>
      </div>

      {/* Step content */}
      <div className="w-full max-w-[640px] relative">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={stepVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            {steps[step]}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
