import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { getMeFn } from "@/lib/server-functions";

export type AppRole = "farmer" | "investor" | "admin";

export interface User {
  id: string;
  email: string;
}

interface AuthCtx {
  user: User | null;
  role: AppRole | null;
  loading: boolean;
  login: (token: string, user: User, role: AppRole) => void;
  signOut: () => Promise<void>;
}

const Ctx = createContext<AuthCtx>({
  user: null,
  role: null,
  loading: true,
  login: () => {},
  signOut: async () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<AppRole | null>(null);
  const [loading, setLoading] = useState(true);

  async function loadMe() {
    const token = typeof window !== "undefined" ? localStorage.getItem("agrolink_token") : null;
    if (!token) {
      setUser(null);
      setRole(null);
      setLoading(false);
      return;
    }

    try {
      const res = await getMeFn();
      setUser(res.user);
      setRole(res.role as AppRole);
    } catch (err) {
      console.error("Failed to load user profile:", err);
      // Clear invalid token
      if (typeof window !== "undefined") {
        localStorage.removeItem("agrolink_token");
      }
      setUser(null);
      setRole(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMe();
  }, []);

  const login = (token: string, newUser: User, newRole: AppRole) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("agrolink_token", token);
    }
    setUser(newUser);
    setRole(newRole);
  };

  const signOut = async () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("agrolink_token");
    }
    setUser(null);
    setRole(null);
  };

  return (
    <Ctx.Provider
      value={{
        user,
        role,
        loading,
        login,
        signOut,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export const useAuth = () => useContext(Ctx);

