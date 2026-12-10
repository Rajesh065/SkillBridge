"use client";

import { ProtectedRoute } from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import {
  Briefcase,
  Users,
  Eye,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  Clock,
} from "lucide-react";

function ProfessionalDashboard() {
  const { user } = useAuth();

  const stats = [
    { label: "Profile views", value: "128", change: "+18%", icon: Eye, color: "text-blue-600 bg-blue-50" },
    { label: "Applications", value: "7", change: "+2", icon: Briefcase, color: "text-emerald-600 bg-emerald-50" },
    { label: "Connections", value: "487", change: "+12", icon: Users, color: "text-violet-600 bg-violet-50" },
    { label: "Profile strength", value: "82%", change: "+5%", icon: TrendingUp, color: "text-amber-600 bg-amber-50" },
  ];

  const recentActivity = [
    { text: "Your application for Senior Product Designer at NovaFin is under review", time: "2h ago", type: "job" },
    { text: "Meera Kapoor accepted your connection request", time: "5h ago", type: "network" },
    { text: "3 new jobs match your profile", time: "1d ago", type: "job" },
    { text: "Arjun Mehta liked your post", time: "1d ago", type: "feed" },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Welcome back, {user?.name.split(" ")[0]}
        </h1>
        <p className="mt-1 text-slate-500">Here&apos;s your career activity overview.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className={`rounded-lg p-2 ${s.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-xs font-medium text-emerald-600">{s.change}</span>
              </div>
              <p className="mt-4 text-2xl font-bold text-slate-900">{s.value}</p>
              <p className="text-sm text-slate-500">{s.label}</p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <h2 className="font-semibold text-slate-900">Recent Activity</h2>
          </div>
          <div className="divide-y divide-slate-50">
            {recentActivity.map((a, i) => (
              <div key={i} className="flex items-start gap-3 px-5 py-3.5">
                <div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100">
                  {a.type === "job" ? (
                    <Briefcase className="h-4 w-4 text-slate-600" />
                  ) : a.type === "network" ? (
                    <Users className="h-4 w-4 text-slate-600" />
                  ) : (
                    <CheckCircle2 className="h-4 w-4 text-slate-600" />
                  )}
                </div>
                <div>
                  <p className="text-sm text-slate-800">{a.text}</p>
                  <p className="mt-0.5 text-xs text-slate-400">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-5 py-4">
            <h2 className="font-semibold text-slate-900">Quick Actions</h2>
          </div>
          <div className="space-y-2 p-4">
            <Link
              href="/jobs"
              className="flex items-center justify-between rounded-lg border border-slate-100 px-4 py-3 text-sm font-medium text-slate-800 transition hover:bg-blue-50 hover:text-blue-700"
            >
              Browse opportunities
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/network"
              className="flex items-center justify-between rounded-lg border border-slate-100 px-4 py-3 text-sm font-medium text-slate-800 transition hover:bg-blue-50 hover:text-blue-700"
            >
              Grow your network
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/profile"
              className="flex items-center justify-between rounded-lg border border-slate-100 px-4 py-3 text-sm font-medium text-slate-800 transition hover:bg-blue-50 hover:text-blue-700"
            >
              Complete your profile
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/"
              className="flex items-center justify-between rounded-lg border border-slate-100 px-4 py-3 text-sm font-medium text-slate-800 transition hover:bg-blue-50 hover:text-blue-700"
            >
              Share an update
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Profile completeness */}
      <div className="rounded-xl border border-slate-200 bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Profile strength: 82%</h2>
            <p className="mt-1 text-blue-100">
              Add more skills and a portfolio link to reach 100% and get more visibility.
            </p>
          </div>
          <Link
            href="/profile"
            className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-blue-700 shadow-sm hover:bg-blue-50"
          >
            Improve profile
          </Link>
        </div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/20">
          <div className="h-full w-[82%] rounded-full bg-white" />
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <ProtectedRoute allowedRoles={["professional"]}>
      <ProfessionalDashboard />
    </ProtectedRoute>
  );
}
