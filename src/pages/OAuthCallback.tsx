import { useState, useEffect } from "react";
import { useParams, useSearchParams, useNavigate } from "react-router-dom";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { apiFetch } from "@/dashboard/api/client";

interface OAuthAccount {
  id: string;
  name: string;
}

type CallbackState = "loading" | "select" | "connecting" | "success" | "error";

export default function OAuthCallback() {
  const { platform } = useParams<{ platform: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [state, setState] = useState<CallbackState>("loading");
  const [accounts, setAccounts] = useState<OAuthAccount[]>([]);
  const [selectedAccount, setSelectedAccount] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState("");

  // Retrieve client slug from localStorage or default
  const clientSlug = localStorage.getItem("selected_client_slug") || "labbit";

  useEffect(() => {
    const code = searchParams.get("code");
    const stateParam = searchParams.get("state");

    if (!code || !platform) {
      setErrorMsg("Missing authorization code.");
      setState("error");
      return;
    }

    const qs = new URLSearchParams({ code });
    if (stateParam) qs.set("state", stateParam);

    apiFetch<{ connected?: boolean; accounts?: OAuthAccount[] }>(
      `/api/clients/${clientSlug}/oauth/${platform}/callback?${qs.toString()}`
    )
      .then((res) => {
        if (res.accounts && res.accounts.length > 1) {
          setAccounts(res.accounts);
          setSelectedAccount(res.accounts[0].id);
          setState("select");
        } else {
          setState("success");
        }
      })
      .catch((err) => {
        setErrorMsg(err?.message || "Connection failed.");
        setState("error");
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (state === "success") {
      const timer = setTimeout(() => navigate("/settings"), 2000);
      return () => clearTimeout(timer);
    }
  }, [state, navigate]);

  const handleSelectAccount = async () => {
    const account = accounts.find((a) => a.id === selectedAccount);
    if (!account || !platform) return;
    setState("connecting");
    try {
      await apiFetch(`/api/clients/${clientSlug}/oauth/${platform}/select-account`, {
        method: "POST",
        body: JSON.stringify({ account_id: account.id, account_name: account.name }),
      });
      setState("success");
    } catch {
      setErrorMsg("Failed to connect the selected account.");
      setState("error");
    }
  };

  const platformLabel =
    platform === "google_ads" ? "Google Ads" :
    platform === "linkedin" ? "LinkedIn Ads" :
    platform === "hubspot" ? "HubSpot" :
    platform || "Platform";

  return (
    <div className="dashboard min-h-screen bg-[hsl(var(--background))] flex flex-col items-center justify-center px-4">
      <img src="/growthbio-logo-white.png" alt="Growth Bio" className="h-8 object-contain mb-8" />

      <Card className="w-full max-w-md bg-card border-border">
        <CardContent className="p-8 flex flex-col items-center text-center gap-6">
          {state === "loading" && (
            <>
              <Loader2 className="h-10 w-10 animate-spin text-[hsl(var(--gold))]" />
              <p className="text-foreground font-medium">Connecting your {platformLabel} account…</p>
            </>
          )}

          {state === "select" && (
            <>
              <h2 className="text-lg font-semibold text-foreground">Select which account to connect</h2>
              <RadioGroup value={selectedAccount} onValueChange={setSelectedAccount} className="w-full text-left">
                {accounts.map((a) => (
                  <label
                    key={a.id}
                    className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-muted/50 cursor-pointer transition-colors"
                  >
                    <RadioGroupItem value={a.id} />
                    <div>
                      <p className="text-sm font-medium text-foreground">{a.name}</p>
                      <p className="text-xs text-muted-foreground">ID: {a.id}</p>
                    </div>
                  </label>
                ))}
              </RadioGroup>
              <Button
                onClick={handleSelectAccount}
                className="w-full bg-[hsl(var(--gold))] text-[hsl(var(--brown))] hover:bg-[hsl(var(--gold-hover))] font-semibold"
              >
                Connect
              </Button>
            </>
          )}

          {state === "connecting" && (
            <>
              <Loader2 className="h-10 w-10 animate-spin text-[hsl(var(--gold))]" />
              <p className="text-foreground font-medium">Connecting account…</p>
            </>
          )}

          {state === "success" && (
            <>
              <CheckCircle2 className="h-12 w-12 text-green-400" />
              <p className="text-foreground font-semibold text-lg">Connected!</p>
              <p className="text-muted-foreground text-sm">Redirecting to Settings…</p>
            </>
          )}

          {state === "error" && (
            <>
              <AlertCircle className="h-12 w-12 text-destructive" />
              <p className="text-foreground font-medium">Connection failed</p>
              <p className="text-muted-foreground text-sm">{errorMsg || "Please try again from Settings."}</p>
              <Button variant="outline" onClick={() => navigate("/settings")} className="border-border">
                Back to Settings
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
