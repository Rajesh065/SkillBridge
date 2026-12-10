"use client";

import { ProtectedRoute } from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";
import {
  Users,
  Briefcase,
  Activity,
  Shield,
  TrendingUp,
  UserCheck,
  AlertTriangle,
} from "lucide-react";

function AdminDashboard() {
  const { user } = useAuth();

  const stats = [
    { label: "Total Users", value: "12,847", change: "+342 this week", icon: Users, color: "text-blue-600 bg-blue-50" },
    { label: "Active Jobs", value: "1,256", change: "+89 this week", icon: Briefcase, color: "text-emerald-600 bg-emerald-50" },
    { label: "Daily Active", value: "3,412", change: "+8.2%", icon: Activity, color: "text-violet-600 bg-violet-50" },
    { label: "Reported Content", value: "7", change: "Needs review", icon: AlertTriangle, color: "text-amber-600 bg-amber-50" },
  ];

  const recentUsers = [
    { name: "Kavya Nair", role: "professional", joined: "2 hours ago" },
    { name: "TechHire Solutions", role: "recruiter", joined: "5 hours ago" },
    { name: "Aditya Rao", role: "professional", joined: "Yesterday" },
    { name: "GrowthLabs HR", role: "recruiter", joined: "Yesterday" },
  ];

  const systemHealth = [
    { label: "API Latency", value: "42ms", status: "good" },
    { label: "Error Rate", value: "0.08%", status: "good" },
    { label: "Uptime (30d)", value: "99.97%", status: "good" },
    { label: "Storage", value: "68% used", status: "ok" },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <div className="flex items-center gap-2">
          <Shield className="h-6 w-6 text-blue-600" />
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Admin Dashboard</h1>
        </div>
        <p className="mt-1 text-slate-500">
          Platform overview · Signed in as {user?.name}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className={`inline-flex rounded-lg p-2 ${s.color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <p className="mt-4 text-2xl font-bold text-slate-900">{s.value}</p>
              <p className="text-sm text-slate-500">{s.label}</p>
              <p className="mt-1 text-xs text-slate-400">{s.change}</p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent signups */}
        <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-5 py-4">
            <h2 className="font-semibold text-slate-900">Recent Signups</h2>
          </div>
          <div className="divide-y divide-slate-50">
            {recentUsers.map((u, i) => (
              <div key={i} className="flex items-center justify-between px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-200 text-xs font-semibold text-slate-700">
                    {u.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">{u.name}</p>
                    <p className="text-xs capitalize text-slate-500">{u.role}</p>
                  </div>
                </div>
                <span className="text-xs text-slate-400">{u.joined}</span>
              </div>
            ))}
          </div>
        </div>

        {/* System health */}
        <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-5 py-4">
            <h2 className="font-semibold text-slate-900">System Health</h2>
          </div>
          <div className="grid grid-cols-2 gap-4 p-5">
            {systemHealth.map((h) => (
              <div key={h.label} className="rounded-lg border border-slate-100 p-4">
                <p className="text-xs font-medium text-slate-500">{h.label}</p>
                <p className="mt-1 text-xl font-bold text-slate-900">{h.value}</p>
                <span
                  className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-medium ${
                    h.status === "good"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-amber-50 text-amber-700"
                  }`}
                >
                  {h.status === "good" ? "Healthy" : "Monitor"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="font-semibold text-slate-900">Quick Admin Actions</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <button className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
            View all users
          </button>
          <button className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
            Moderate content
          </button>
          <button className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
            View reported items
          </button>
          <button className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
            Platform settings
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AdminPage() {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <AdminDashboard />
    </ProtectedRoute>
  );
}
