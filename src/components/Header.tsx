"use client";

import { Search, Bell, Menu, Plus, LogOut } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export function Header({ onMenuClick }: { onMenuClick?: () => void }) {
  const [query, setQuery] = useState("");
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 md:px-6">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          aria-label="Open menu"
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 md:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              user.role === "recruiter"
                ? "Search candidates, jobs..."
                : user.role === "admin"
                ? "Search users, jobs..."
                : "Search people, jobs, posts..."
            }
            className="w-48 rounded-full border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100 sm:w-72 lg:w-96"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        {user.role === "recruiter" && (
          <Link
            href="/jobs?post=1"
            className="hidden items-center gap-1.5 rounded-full bg-blue-600 px-3.5 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 sm:inline-flex"
          >
            <Plus className="h-4 w-4" />
            Post Job
          </Link>
        )}
        <Link
          href="/notifications"
          className="relative rounded-full p-2 text-slate-500 hover:bg-slate-100"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
        </Link>
        <Link
          href="/profile"
          className="flex items-center gap-2.5 rounded-full p-1 pr-2 transition hover:bg-slate-100"
          title="View profile"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-sm font-semibold text-white">
            {user.avatar}
          </div>
          <div className="hidden text-left sm:block">
            <p className="text-sm font-medium text-slate-900">{user.name}</p>
            <p className="text-xs capitalize text-slate-500">{user.role}</p>
          </div>
        </Link>
        <button
          onClick={logout}
          title="Sign out"
          className="rounded-full p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
        >
          <LogOut className="h-4 w-4" />
        </button>
      </div>
    </header>
  );
}
