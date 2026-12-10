"use client";

import { ProtectedRoute } from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import {
  Briefcase,
  Users,
  Eye,
  FileText,
  ArrowRight,
  Plus,
  TrendingUp,
} from "lucide-react";

function RecruiterDashboard() {
  const { user } = useAuth();

  const stats = [
    { label: "Active Jobs", value: "6", icon: Briefcase, color: "text-blue-600 bg-blue-50" },
    { label: "Applicants", value: "142", icon: Users, color: "text-emerald-600 bg-emerald-50" },
    { label: "Profile views", value: "89", icon: Eye, color: "text-violet-600 bg-violet-50" },
    { label: "Interviews scheduled", value: "11", icon: FileText, color: "text-amber-600 bg-amber-50" },
  ];

  const openJobs = [
    { title: "Senior Product Designer", applicants: 34, status: "Active", posted: "5 days ago" },
    { title: "Frontend Engineer", applicants: 58, status: "Active", posted: "2 days ago" },
    { title: "Product Manager – Growth", applicants: 27, status: "Active", posted: "1 week ago" },
    { title: "UX Researcher", applicants: 12, status: "Draft", posted: "Yesterday" },
  ];

  const recentApplicants = [
    { name: "Ananya Iyer", role: "Product Designer", job: "Senior Product Designer", time: "1h ago" },
    { name: "Karthik Reddy", role: "Frontend Engineer", job: "Frontend Engineer", time: "3h ago" },
    { name: "Sneha Patel", role: "Product Manager", job: "Product Manager – Growth", time: "5h ago" },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Recruiter Dashboard
          </h1>
          <p className="mt-1 text-slate-500">Welcome, {user?.name}. Manage your hiring pipeline.</p>
        </div>
        <Link
          href="/jobs?post=1"
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-blue-700"
        >
          <Plus className="h-4 w-4" />
          Post a Job
        </Link>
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
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Open Jobs */}
        <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <h2 className="font-semibold text-slate-900">Your Job Postings</h2>
            <Link href="/jobs" className="text-sm font-medium text-blue-600 hover:underline">
              View all
            </Link>
          </div>
          <div className="divide-y divide-slate-50">
            {openJobs.map((job, i) => (
              <div key={i} className="flex items-center justify-between px-5 py-3.5">
                <div>
                  <p className="text-sm font-medium text-slate-900">{job.title}</p>
                  <p className="text-xs text-slate-500">
                    {job.applicants} applicants · {job.posted}
                  </p>
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                    job.status === "Active"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {job.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Applicants */}
        <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <h2 className="font-semibold text-slate-900">Recent Applicants</h2>
            <Link href="/network" className="text-sm font-medium text-blue-600 hover:underline">
              View all
            </Link>
          </div>
          <div className="divide-y divide-slate-50">
            {recentApplicants.map((a, i) => (
              <div key={i} className="flex items-center gap-3 px-5 py-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200 text-sm font-semibold text-slate-700">
                  {a.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-slate-900">{a.name}</p>
                  <p className="truncate text-xs text-slate-500">
                    {a.role} · Applied for {a.job}
                  </p>
                </div>
                <span className="text-xs text-slate-400">{a.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-gradient-to-r from-indigo-600 to-violet-600 p-6 text-white">
        <div className="flex items-center gap-3">
          <TrendingUp className="h-6 w-6" />
          <div>
            <h2 className="text-lg font-semibold">Hiring tip</h2>
            <p className="mt-1 text-indigo-100">
              Profiles with salary ranges and clear responsibilities get 2.4× more qualified applicants.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RecruiterPage() {
  return (
    <ProtectedRoute allowedRoles={["recruiter"]}>
      <RecruiterDashboard />
    </ProtectedRoute>
  );
}
