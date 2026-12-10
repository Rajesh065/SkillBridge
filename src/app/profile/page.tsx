"use client";

import { useState } from "react";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";
import { MapPin, Building2, Link as LinkIcon, Edit2, Briefcase, GraduationCap, X, Save } from "lucide-react";

function ProfilePageContent() {
  const { user, updateUser } = useAuth();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: user?.name ?? "",
    headline: user?.headline ?? "",
    location: user?.location ?? "",
    company: user?.company ?? "",
    about: user?.about ?? "",
    website: user?.website ?? "",
  });
  const [saved, setSaved] = useState(false);

  if (!user) return null;

  const openEdit = () => {
    setForm({
      name: user.name,
      headline: user.headline ?? "",
      location: user.location ?? "",
      company: user.company ?? "",
      about: user.about ?? "",
      website: user.website ?? "",
    });
    setEditing(true);
  };

  const handleSave = () => {
    if (!form.name.trim()) return;
    updateUser({
      name: form.name.trim(),
      headline: form.headline.trim(),
      location: form.location.trim(),
      company: form.company.trim(),
      about: form.about.trim(),
      website: form.website.trim(),
    });
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Cover + Avatar */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="h-32 bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600" />
        <div className="relative px-6 pb-6">
          <div className="-mt-12 flex items-end justify-between">
            <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-blue-500 to-indigo-600 text-2xl font-bold text-white shadow-md">
              {user.avatar}
            </div>
            <button
              onClick={openEdit}
              className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <Edit2 className="h-4 w-4" />
              Edit Profile
            </button>
          </div>

          <div className="mt-4">
            <h1 className="text-2xl font-bold text-slate-900">{user.name}</h1>
            <p className="mt-1 text-slate-600">
              {user.headline || (user.role === "recruiter" ? "Recruiter" : "Professional")}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500">
              {user.company && (
                <span className="flex items-center gap-1">
                  <Building2 className="h-4 w-4" />
                  {user.role === "recruiter" ? user.company : `Currently at ${user.company}`}
                </span>
              )}
              {user.location && (
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {user.location}
                </span>
              )}
              {user.website && (
                <a
                  href={user.website.startsWith("http") ? user.website : `https://${user.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-blue-600 hover:underline"
                >
                  <LinkIcon className="h-4 w-4" />
                  {user.website.replace(/^https?:\/\//, "")}
                </a>
              )}
            </div>
            <p className="mt-3 text-sm capitalize text-slate-500">
              {user.role} · {user.email}
            </p>
          </div>
        </div>
      </div>

      {/* About */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="font-semibold text-slate-900">About</h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-700">
          {user.about || "No bio added yet. Click Edit Profile to add one."}
        </p>
      </section>

      {/* Experience (demo static for professional) */}
      {user.role === "professional" && (
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2">
            <Briefcase className="h-5 w-5 text-blue-600" />
            <h2 className="font-semibold text-slate-900">Experience</h2>
          </div>
          <div className="mt-4 space-y-5">
            <div className="flex gap-4">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-blue-100 text-sm font-bold text-blue-700">
                DS
              </div>
              <div>
                <p className="font-medium text-slate-900">Senior Product Designer</p>
                <p className="text-sm text-slate-600">DesignStudio · Full-time</p>
                <p className="text-xs text-slate-400">Jan 2023 – Present · Bangalore</p>
                <p className="mt-2 text-sm text-slate-600">
                  Leading design for the core product suite. Built and maintained the design system
                  used by 4 product teams.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-slate-100 text-sm font-bold text-slate-700">
                TC
              </div>
              <div>
                <p className="font-medium text-slate-900">Product Designer</p>
                <p className="text-sm text-slate-600">TechCorp · Full-time</p>
                <p className="text-xs text-slate-400">Mar 2020 – Dec 2022 · Mumbai</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {user.role === "professional" && (
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-blue-600" />
            <h2 className="font-semibold text-slate-900">Education</h2>
          </div>
          <div className="mt-4 flex gap-4">
            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-sm font-bold text-indigo-700">
              NID
            </div>
            <div>
              <p className="font-medium text-slate-900">National Institute of Design</p>
              <p className="text-sm text-slate-600">Bachelor of Design · Interaction Design</p>
              <p className="text-xs text-slate-400">2014 – 2018</p>
            </div>
          </div>
        </section>
      )}

      {user.role === "professional" && (
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="font-semibold text-slate-900">Skills</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {[
              "Product Design",
              "Design Systems",
              "Figma",
              "User Research",
              "Prototyping",
              "Accessibility",
              "Design Ops",
            ].map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-700"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Edit modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/50" onClick={() => setEditing(false)} />
          <div className="relative z-10 w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Edit profile</h2>
              <button
                onClick={() => setEditing(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">Name *</label>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">Headline</label>
                <input
                  value={form.headline}
                  onChange={(e) => setForm({ ...form, headline: e.target.value })}
                  placeholder="Your professional headline"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">Company</label>
                  <input
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">Location</label>
                  <input
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">Website</label>
                <input
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                  placeholder="yoursite.com"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">About</label>
                <textarea
                  value={form.about}
                  onChange={(e) => setForm({ ...form, about: e.target.value })}
                  rows={4}
                  className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
                >
                  <Save className="h-4 w-4" />
                  Save changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {saved && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white shadow-lg">
          Profile updated
        </div>
      )}
    </div>
  );
}

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <ProfilePageContent />
    </ProtectedRoute>
  );
}
