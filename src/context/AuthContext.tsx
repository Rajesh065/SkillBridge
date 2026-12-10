"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useRouter } from "next/navigation";

export type Role = "professional" | "recruiter" | "admin";

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
  headline?: string;
  avatar: string;
  location?: string;
  company?: string;
  about?: string;
  website?: string;
};

type AuthContextType = {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (name: string, email: string, password: string, role: Role) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
  hasRole: (...roles: Role[]) => boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Demo users for testing
const DEMO_USERS: (User & { password: string })[] = [
  {
    id: "1",
    name: "Priya Sharma",
    email: "priya@example.com",
    password: "password123",
    role: "professional",
    headline: "Product Designer · Building thoughtful digital experiences",
    avatar: "PS",
    location: "Bangalore, India",
    company: "DesignStudio",
    about:
      "Product designer with 6+ years of experience crafting user-centered digital products. Passionate about design systems, accessibility, and turning complex problems into simple, delightful experiences. Previously at early-stage startups and a large tech company.",
    website: "priyasharma.design",
  },
  {
    id: "2",
    name: "Rajesh Kumar",
    email: "rajesh@company.com",
    password: "password123",
    role: "recruiter",
    headline: "Talent Acquisition Lead @ NovaFin",
    avatar: "RK",
    location: "Mumbai, India",
    company: "NovaFin",
    about: "Hiring top talent across product, engineering, and design. Always open to great candidates.",
    website: "novafin.com",
  },
  {
    id: "3",
    name: "Admin User",
    email: "admin@skillbridge.com",
    password: "admin123",
    role: "admin",
    headline: "Platform Administrator",
    avatar: "AU",
    location: "India",
    company: "SkillBridge",
    about: "Managing the SkillBridge platform and ensuring a great experience for all users.",
  },
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Tell the boot watchdog in layout.tsx that the app hydrated
    (window as unknown as { __sbReady?: boolean }).__sbReady = true;
    // Restore session from localStorage
    try {
      const stored = localStorage.getItem("skillbridge_user");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && typeof parsed.id === "string" && typeof parsed.role === "string") {
          setUser(parsed as User);
        } else {
          localStorage.removeItem("skillbridge_user");
        }
      }
    } catch {
      // corrupted or blocked storage: start logged out
    } finally {
      setIsLoading(false);
    }
  }, []);

  const persist = (u: User | null) => {
    try {
      if (u) localStorage.setItem("skillbridge_user", JSON.stringify(u));
      else localStorage.removeItem("skillbridge_user");
    } catch {}
  };

  const login = async (email: string, password: string) => {
    await new Promise((r) => setTimeout(r, 400)); // simulate network

    const found = DEMO_USERS.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (!found) {
      return { success: false, error: "Invalid email or password" };
    }

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password: _pw, ...safeUser } = found;
    setUser(safeUser);
    persist(safeUser);
    return { success: true };
  };

  const signup = async (name: string, email: string, password: string, role: Role) => {
    await new Promise((r) => setTimeout(r, 500));

    if (DEMO_USERS.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { success: false, error: "An account with this email already exists" };
    }

    if (password.length < 6) {
      return { success: false, error: "Password must be at least 6 characters" };
    }

    const safeRole: Role = role === "recruiter" ? "recruiter" : "professional";
    const newUser: User = {
      id: Date.now().toString(),
      name: name.trim(),
      email,
      role: safeRole,
      headline: safeRole === "recruiter" ? "Recruiter" : "Professional",
      avatar: name
        .trim()
        .split(/\s+/)
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase(),
      location: "",
      company: "",
      about: "",
    };

    setUser(newUser);
    persist(newUser);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    persist(null);
    router.push("/login");
  };

  const updateUser = (updates: Partial<User>) => {
    setUser((prev) => {
      if (!prev) return prev;
      const next = { ...prev, ...updates };
      // Keep avatar in sync with name if name changed
      if (updates.name && updates.name.trim()) {
        next.avatar = updates.name
          .trim()
          .split(/\s+/)
          .map((n) => n[0])
          .join("")
          .slice(0, 2)
          .toUpperCase();
      }
      persist(next);
      return next;
    });
  };

  const hasRole = (...roles: Role[]) => {
    if (!user) return false;
    return roles.includes(user.role);
  };

  return (
    <AuthContext.Provider
      value={{ user, isLoading, login, signup, logout, updateUser, hasRole }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
