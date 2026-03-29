import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import growthbioFullColor from "@/assets/logos/growthbio-full-color.png";

export default function LoginPlaceholder() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // No real auth — just redirect
    navigate("/app/overview");
  };

  return (
    <div className="dashboard min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <img
            src={growthbioFullColor}
            alt="growthbio"
            style={{ width: 180, height: "auto", objectFit: "contain" }}
            className="mx-auto"
          />
          <p className="text-sm text-muted-foreground mt-4">Client Intelligence Dashboard</p>
        </div>

        <Card className="bg-card border-border">
          <CardHeader className="pb-4">
            <h2 className="text-lg font-semibold text-foreground text-center">Sign In</h2>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-secondary border-border text-foreground placeholder:text-muted-foreground"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="text-foreground">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-secondary border-border text-foreground placeholder:text-muted-foreground"
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/80 font-semibold"
              >
                Sign In
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                <a href="#" className="hover:text-foreground transition-colors">Forgot password?</a>
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
