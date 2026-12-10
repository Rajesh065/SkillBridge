"use client";

import { useState } from "react";
import { UserPlus, UserCheck, Search, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { ProtectedRoute } from "@/components/ProtectedRoute";

type Person = {
  id: number;
  name: string;
  role: string;
  company: string;
  location: string;
  avatar: string;
  mutual: number;
  connected: boolean;
};

const initialPeople: Person[] = [
  {
    id: 1,
    name: "Vikram Singh",
    role: "Staff Engineer",
    company: "Google",
    location: "Bangalore",
    avatar: "VS",
    mutual: 12,
    connected: false,
  },
  {
    id: 2,
    name: "Meera Kapoor",
    role: "Head of Design",
    company: "Swiggy",
    location: "Bangalore",
    avatar: "MK",
    mutual: 8,
    connected: true,
  },
  {
    id: 3,
    name: "Aditya Rao",
    role: "Product Lead",
    company: "PhonePe",
    location: "Hyderabad",
    avatar: "AR",
    mutual: 5,
    connected: false,
  },
  {
    id: 4,
    name: "Kavya Nair",
    role: "Engineering Manager",
    company: "Freshworks",
    location: "Chennai",
    avatar: "KN",
    mutual: 15,
    connected: false,
  },
  {
    id: 5,
    name: "Rohan Desai",
    role: "Growth PM",
    company: "Razorpay",
    location: "Bangalore",
    avatar: "RD",
    mutual: 3,
    connected: true,
  },
  {
    id: 6,
    name: "Ishita Bose",
    role: "Data Scientist",
    company: "CRED",
    location: "Bangalore",
    avatar: "IB",
    mutual: 7,
    connected: false,
  },
  {
    id: 7,
    name: "Siddharth Jain",
    role: "Founder",
    company: "BuildFast",
    location: "Delhi NCR",
    avatar: "SJ",
    mutual: 2,
    connected: false,
  },
  {
    id: 8,
    name: "Neha Gupta",
    role: "Senior UX Designer",
    company: "Microsoft",
    location: "Hyderabad",
    avatar: "NG",
    mutual: 9,
    connected: false,
  },
];

function NetworkPageContent() {
  const [people, setPeople] = useState(initialPeople);
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState<"suggestions" | "connections">("suggestions");

  const filtered = people.filter((p) => {
    const matches =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.role.toLowerCase().includes(search.toLowerCase()) ||
      p.company.toLowerCase().includes(search.toLowerCase());
    if (tab === "connections") return matches && p.connected;
    return matches && !p.connected;
  });

  const toggleConnect = (id: number) => {
    setPeople((prev) =>
      prev.map((p) => (p.id === id ? { ...p, connected: !p.connected } : p))
    );
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">My Network</h1>
        <p className="mt-1 text-slate-500">Grow your professional circle and discover new connections.</p>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, role, or company..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>
        <div className="flex rounded-lg border border-slate-200 bg-white p-1">
          <button
            onClick={() => setTab("suggestions")}
            className={cn(
              "rounded-md px-4 py-1.5 text-sm font-medium",
              tab === "suggestions" ? "bg-blue-600 text-white" : "text-slate-600 hover:bg-slate-50"
            )}
          >
            Suggestions
          </button>
          <button
            onClick={() => setTab("connections")}
            className={cn(
              "rounded-md px-4 py-1.5 text-sm font-medium",
              tab === "connections" ? "bg-blue-600 text-white" : "text-slate-600 hover:bg-slate-50"
            )}
          >
            Connections
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((person) => (
          <div
            key={person.id}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
          >
            <div className="flex flex-col items-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-lg font-semibold text-white">
                {person.avatar}
              </div>
              <h3 className="mt-3 font-semibold text-slate-900">{person.name}</h3>
              <p className="mt-0.5 text-sm text-slate-600">{person.role}</p>
              <p className="text-sm text-slate-500">{person.company}</p>
              <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                <MapPin className="h-3 w-3" />
                {person.location}
              </p>
              <p className="mt-2 text-xs text-slate-500">{person.mutual} mutual connections</p>

              <button
                onClick={() => toggleConnect(person.id)}
                className={cn(
                  "mt-4 flex w-full items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium transition",
                  person.connected
                    ? "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                )}
              >
                {person.connected ? (
                  <>
                    <UserCheck className="h-4 w-4" />
                    Connected
                  </>
                ) : (
                  <>
                    <UserPlus className="h-4 w-4" />
                    Connect
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-xl border border-dashed border-slate-200 bg-white py-16 text-center">
          <p className="text-slate-500">
            {tab === "connections" ? "No connections yet. Start connecting!" : "No suggestions match your search."}
          </p>
        </div>
      )}
    </div>
  );
}


export default function NetworkPage() {
  return (
    <ProtectedRoute>
      <NetworkPageContent />
    </ProtectedRoute>
  );
}
