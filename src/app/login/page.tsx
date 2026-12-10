"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Zap, Eye, EyeOff, User, Briefcase, Shield } from "lucide-react";

const DEMO_ACCOUNTS = [
  {
    label: "Professional",
    email: "priya@example.com",
    password: "password123",
    icon: User,
    color: "bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100",
  },
  {
    label: "Recruiter",
    email: "rajesh@company.com",
    password: "password123",
    icon: Briefcase,
    color: "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100",
  },
  {
    label: "Admin",
    email: "admin@skillbridge.com",
    password: "admin123",
    icon: Shield,
    color: "bg-violet-50 text-violet-700 border-violet-200 hover:bg-violet-100",
  },
];

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [quickLoading, setQuickLoading] = useState<string | null>(null);
  const { login, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) return;
    if (user.role === "recruiter") router.replace("/recruiter");
    else if (user.role === "admin") router.replace("/admin");
    else router.replace("/dashboard");
  }, [user, router]);

  if (user) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await login(email, password);
    setLoading(false);

    if (!result.success) {
      setError(result.error || "Login failed");
      return;
    }
  };

  const handleQuickLogin = async (demoEmail: string, demoPassword: string, label: string) => {
    setError("");
    setQuickLoading(label);
    setEmail(demoEmail);
    setPassword(demoPassword);

    const result = await login(demoEmail, demoPassword);
    setQuickLoading(null);

    if (!result.success) {
      setError(result.error || "Login failed");
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Left branding panel */}
      <div className="hidden w-1/2 flex-col justify-between bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700 p-12 text-white lg:flex">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20">
            <Zap className="h-6 w-6" />
          </div>
          <span className="text-2xl font-bold">SkillBridge</span>
        </div>
        <div>
          <h1 className="text-4xl font-bold leading-tight">
            Connect. Grow.<br />Get hired.
          </h1>
          <p className="mt-4 text-lg text-blue-100">
            The professional network built for modern careers. Find opportunities,
            build relationships, and advance your career.
          </p>
        </div>
        <p className="text-sm text-blue-200">© 2026 SkillBridge. All rights reserved.</p>
      </div>

      {/* Right form */}
      <div className="flex w-full flex-col justify-center px-6 py-12 lg:w-1/2 lg:px-16">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600">
                <Zap className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-900">SkillBridge</span>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900">Sign in to your account</h2>
          <p className="mt-2 text-sm text-slate-500">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="font-medium text-blue-600 hover:underline">
              Create one
            </Link>
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            {error && (
              <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 pr-10 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || !!quickLoading}
              className="w-full rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          {/* Quick access demo buttons */}
          <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Quick access — demo accounts
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {DEMO_ACCOUNTS.map((acc) => {
                const Icon = acc.icon;
                const isLoadingThis = quickLoading === acc.label;
                return (
                  <button
                    key={acc.label}
                    type="button"
                    disabled={loading || !!quickLoading}
                    onClick={() => handleQuickLogin(acc.email, acc.password, acc.label)}
                    className={`flex flex-col items-center gap-1.5 rounded-lg border px-3 py-3 text-center text-xs font-medium transition disabled:opacity-60 ${acc.color}`}
                  >
                    <Icon className="h-4 w-4" />
                    {isLoadingThis ? "Signing in..." : acc.label}
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-center text-[11px] text-slate-400">
              One click signs you in with the selected role
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
