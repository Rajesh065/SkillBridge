"use client";

import { ProtectedRoute } from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";
import { useState, useEffect } from "react";
import { User, Bell, Shield, Eye, Save } from "lucide-react";

function SettingsPageContent() {
  const { user, updateUser } = useAuth();
  const [saved, setSaved] = useState(false);
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [headline, setHeadline] = useState(user?.headline ?? "");
  const [profileVisibility, setProfileVisibility] = useState("public");
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [jobAlerts, setJobAlerts] = useState(true);
  const [messageNotifs, setMessageNotifs] = useState(true);

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
      setHeadline(user.headline ?? "");
    }
  }, [user]);

  const handleSave = () => {
    if (!name.trim()) return;
    updateUser({
      name: name.trim(),
      headline: headline.trim(),
      // email is display-only in this demo (login key)
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  if (!user) return null;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Settings</h1>
        <p className="mt-1 text-slate-500">Manage your account preferences and privacy.</p>
      </div>

      {/* Account */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center gap-2">
          <User className="h-5 w-5 text-blue-600" />
          <h2 className="font-semibold text-slate-900">Account</h2>
        </div>
        <div className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Display name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Email</label>
            <input
              type="email"
              value={email}
              disabled
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-500 outline-none"
            />
            <p className="mt-1 text-xs text-slate-400">Email is used for login and cannot be changed in this demo.</p>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Headline</label>
            <input
              type="text"
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>
      </section>

      {/* Privacy */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center gap-2">
          <Eye className="h-5 w-5 text-blue-600" />
          <h2 className="font-semibold text-slate-900">Profile Visibility</h2>
        </div>
        <div className="space-y-2">
          {[
            { value: "public", label: "Public", desc: "Anyone can view your profile" },
            { value: "network", label: "Network only", desc: "Only your connections can see full details" },
            { value: "private", label: "Private", desc: "Only you can see your profile" },
          ].map((opt) => (
            <label
              key={opt.value}
              className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-100 p-3 hover:bg-slate-50"
            >
              <input
                type="radio"
                name="visibility"
                value={opt.value}
                checked={profileVisibility === opt.value}
                onChange={() => setProfileVisibility(opt.value)}
                className="mt-1"
              />
              <div>
                <p className="text-sm font-medium text-slate-900">{opt.label}</p>
                <p className="text-xs text-slate-500">{opt.desc}</p>
              </div>
            </label>
          ))}
        </div>
      </section>

      {/* Notifications */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center gap-2">
          <Bell className="h-5 w-5 text-blue-600" />
          <h2 className="font-semibold text-slate-900">Notifications</h2>
        </div>
        <div className="space-y-3">
          {[
            { key: "email", label: "Email notifications", state: emailNotifs, set: setEmailNotifs },
            { key: "jobs", label: "Job alerts matching your profile", state: jobAlerts, set: setJobAlerts },
            { key: "messages", label: "New message notifications", state: messageNotifs, set: setMessageNotifs },
          ].map((item) => (
            <label
              key={item.key}
              className="flex cursor-pointer items-center justify-between rounded-lg border border-slate-100 p-3 hover:bg-slate-50"
            >
              <span className="text-sm font-medium text-slate-900">{item.label}</span>
              <input
                type="checkbox"
                checked={item.state}
                onChange={(e) => item.set(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-blue-600"
              />
            </label>
          ))}
        </div>
      </section>

      {/* Security note */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-2 flex items-center gap-2">
          <Shield className="h-5 w-5 text-blue-600" />
          <h2 className="font-semibold text-slate-900">Security</h2>
        </div>
        <p className="text-sm text-slate-600">
          This is a frontend demo. In production you would manage password, 2FA, active sessions, and data export from here.
        </p>
      </section>

      <div className="flex items-center justify-end gap-3">
        {saved && <span className="text-sm font-medium text-emerald-600">Saved successfully</span>}
        <button
          onClick={handleSave}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-blue-700"
        >
          <Save className="h-4 w-4" />
          Save changes
        </button>
      </div>
    </div>
  );
}

export default function SettingsPage() {
  return (
    <ProtectedRoute>
      <SettingsPageContent />
    </ProtectedRoute>
  );
}
