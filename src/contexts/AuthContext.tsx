import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from "react";
import { apiFetch } from "@/api/client";

export interface AppUser {
  id: string;
  email: string;
  role: string;
  client_id: string | null;
  client_slug: string | null;
}

interface AuthContextType {
  user: AppUser | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  const checkToken = useCallback(async () => {
    const token = localStorage.getItem("gb_token");
    if (!token) {
      setLoading(false);
      return;
    }
    try {
      const me = await apiFetch<AppUser>("/api/auth/me");
      setUser(me);
      localStorage.setItem("gb_user", JSON.stringify(me));
    } catch {
      localStorage.removeItem("gb_token");
      localStorage.removeItem("gb_user");
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    checkToken();
  }, [checkToken]);

  const signIn = useCallback(async (email: string, password: string) => {
    try {
      const res = await apiFetch<{ token: string; user: AppUser }>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      localStorage.setItem("gb_token", res.token);
      localStorage.setItem("gb_user", JSON.stringify(res.user));
      setUser(res.user);
      return { error: null };
    } catch (err: any) {
      return { error: err.message || "Login failed" };
    }
  }, []);

  const signOut = useCallback(() => {
    localStorage.removeItem("gb_token");
    localStorage.removeItem("gb_user");
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
