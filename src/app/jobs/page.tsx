"use client";

import { useState, useEffect, Suspense } from "react";
import { MapPin, Building2, Clock, Bookmark, Search, Plus, X, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";
import { useSearchParams, useRouter } from "next/navigation";

type Job = {
  id: number;
  title: string;
  company: string;
  location: string;
  type: string;
  posted: string;
  salary?: string;
  tags: string[];
  saved: boolean;
  applied: boolean;
};

const initialJobs: Job[] = [
  {
    id: 1,
    title: "Senior Product Designer",
    company: "NovaFin",
    location: "Bangalore / Remote",
    type: "Full-time",
    posted: "2 days ago",
    salary: "₹28–40 LPA",
    tags: ["Design", "Fintech", "0→1"],
    saved: false,
    applied: false,
  },
  {
    id: 2,
    title: "Frontend Engineer (React / Next.js)",
    company: "PixelLabs",
    location: "Remote (India)",
    type: "Full-time",
    posted: "1 day ago",
    salary: "₹22–35 LPA",
    tags: ["React", "TypeScript", "Remote"],
    saved: true,
    applied: false,
  },
  {
    id: 3,
    title: "Product Manager – Growth",
    company: "HireStack",
    location: "Mumbai",
    type: "Full-time",
    posted: "4 days ago",
    salary: "₹30–45 LPA",
    tags: ["Growth", "B2B SaaS"],
    saved: false,
    applied: false,
  },
  {
    id: 4,
    title: "Full Stack Engineer",
    company: "CloudNest",
    location: "Hyderabad / Hybrid",
    type: "Full-time",
    posted: "3 days ago",
    salary: "₹18–28 LPA",
    tags: ["Node.js", "AWS", "PostgreSQL"],
    saved: false,
    applied: false,
  },
  {
    id: 5,
    title: "UX Researcher",
    company: "DesignFirst",
    location: "Remote",
    type: "Contract",
    posted: "5 days ago",
    tags: ["Research", "Qualitative"],
    saved: false,
    applied: false,
  },
  {
    id: 6,
    title: "Engineering Manager",
    company: "ScaleUp Technologies",
    location: "Pune",
    type: "Full-time",
    posted: "1 week ago",
    salary: "₹45–60 LPA",
    tags: ["Leadership", "Platform"],
    saved: false,
    applied: false,
  },
];

function PostJobModal({
  open,
  onClose,
  onSubmit,
}: {
  open: boolean;
  onClose: () => void;
  onSubmit: (job: Omit<Job, "id" | "saved" | "applied" | "posted">) => void;
}) {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("Full-time");
  const [salary, setSalary] = useState("");
  const [tags, setTags] = useState("");

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !company.trim() || !location.trim()) return;
    onSubmit({
      title: title.trim(),
      company: company.trim(),
      location: location.trim(),
      type,
      salary: salary.trim() || undefined,
      tags: tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    });
    setTitle("");
    setCompany("");
    setLocation("");
    setType("Full-time");
    setSalary("");
    setTags("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/50" onClick={onClose} />
      <div className="relative z-10 w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">Post a new job</h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Job title *</label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Senior Product Designer"
              className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">Company *</label>
              <input
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Company name"
                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">Location *</label>
              <input
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Bangalore / Remote"
                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">Job type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option>Full-time</option>
                <option>Part-time</option>
                <option>Contract</option>
                <option>Internship</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">Salary (optional)</label>
              <input
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                placeholder="e.g. ₹20–30 LPA"
                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Skills / tags (comma-separated)
            </label>
            <input
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="React, TypeScript, Design"
              className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
            >
              Publish job
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function JobsPageContent() {
  const [jobs, setJobs] = useState(initialJobs);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "saved" | "applied">("all");
  const [showPostModal, setShowPostModal] = useState(false);
  const [applyToast, setApplyToast] = useState<string | null>(null);
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const router = useRouter();
  const isRecruiter = user?.role === "recruiter";
  const isAdmin = user?.role === "admin";

  // Open post modal when ?post=1 is in URL (from header Post Job link)
  useEffect(() => {
    if (searchParams.get("post") === "1" && (isRecruiter || isAdmin)) {
      setShowPostModal(true);
      router.replace("/jobs", { scroll: false });
    }
  }, [searchParams, isRecruiter, isAdmin, router]);

  const filtered = jobs.filter((j) => {
    const matchesSearch =
      j.title.toLowerCase().includes(search.toLowerCase()) ||
      j.company.toLowerCase().includes(search.toLowerCase()) ||
      j.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    if (filter === "saved") return matchesSearch && j.saved;
    if (filter === "applied") return matchesSearch && j.applied;
    return matchesSearch;
  });

  const toggleSave = (id: number) => {
    setJobs((prev) => prev.map((j) => (j.id === id ? { ...j, saved: !j.saved } : j)));
  };

  const handleApply = (id: number) => {
    const job = jobs.find((j) => j.id === id);
    if (!job || job.applied) return;
    setJobs((prev) => prev.map((j) => (j.id === id ? { ...j, applied: true } : j)));
    setApplyToast(`Applied to ${job.title} at ${job.company}`);
    setTimeout(() => setApplyToast(null), 3000);
  };

  const handlePostJob = (data: Omit<Job, "id" | "saved" | "applied" | "posted">) => {
    const newJob: Job = {
      ...data,
      id: Date.now(),
      posted: "Just now",
      saved: false,
      applied: false,
    };
    setJobs((prev) => [newJob, ...prev]);
    setApplyToast(`Job posted: ${data.title}`);
    setTimeout(() => setApplyToast(null), 3000);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            {isRecruiter ? "Manage Jobs" : "Opportunities"}
          </h1>
          <p className="mt-1 text-slate-500">
            {isRecruiter
              ? "Post and manage your open roles."
              : "Discover roles that match your skills and goals."}
          </p>
        </div>
        {(isRecruiter || isAdmin) && (
          <button
            onClick={() => setShowPostModal(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" />
            Post a Job
          </button>
        )}
      </div>

      {/* Search + Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, company, or skill..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>
        <div className="flex gap-2">
          {(["all", "saved", ...(isRecruiter ? [] : (["applied"] as const))] as const).map(
            (f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium capitalize",
                  filter === f
                    ? "bg-blue-600 text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                )}
              >
                {f === "all" ? "All Jobs" : f === "saved" ? "Saved" : "Applied"}
              </button>
            )
          )}
        </div>
      </div>

      <p className="text-sm text-slate-500">{filtered.length} opportunities found</p>

      <div className="space-y-3">
        {filtered.map((job) => (
          <div
            key={job.id}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-200 hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <h2 className="text-lg font-semibold text-slate-900">{job.title}</h2>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-600">
                  <span className="flex items-center gap-1">
                    <Building2 className="h-3.5 w-3.5" />
                    {job.company}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {job.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {job.posted}
                  </span>
                </div>
                {job.salary && (
                  <p className="mt-2 text-sm font-medium text-emerald-700">{job.salary}</p>
                )}
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                    {job.type}
                  </span>
                  {job.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <button
                  onClick={() => toggleSave(job.id)}
                  className={cn(
                    "rounded-lg p-2 transition",
                    job.saved
                      ? "bg-blue-50 text-blue-600"
                      : "text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                  )}
                >
                  <Bookmark className={cn("h-5 w-5", job.saved && "fill-current")} />
                </button>
                {!isRecruiter && !isAdmin && (
                  <button
                    onClick={() => handleApply(job.id)}
                    disabled={job.applied}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium transition",
                      job.applied
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-blue-600 text-white hover:bg-blue-700"
                    )}
                  >
                    {job.applied ? (
                      <>
                        <Check className="h-4 w-4" />
                        Applied
                      </>
                    ) : (
                      "Apply"
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-200 bg-white py-16 text-center">
            <p className="text-slate-500">No opportunities match your filters.</p>
          </div>
        )}
      </div>

      <PostJobModal
        open={showPostModal}
        onClose={() => setShowPostModal(false)}
        onSubmit={handlePostJob}
      />

      {applyToast && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white shadow-lg">
          {applyToast}
        </div>
      )}
    </div>
  );
}

export default function JobsPage() {
  return (
    <ProtectedRoute>
      <Suspense
        fallback={
          <div className="flex h-64 items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
          </div>
        }
      >
        <JobsPageContent />
      </Suspense>
    </ProtectedRoute>
  );
}
