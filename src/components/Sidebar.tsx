"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Briefcase,
  Users,
  MessageSquare,
  Bell,
  User,
  Settings,
  Zap,
  LayoutDashboard,
  LogOut,
  Shield,
  UserCheck,
  BarChart3,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth, Role } from "@/context/AuthContext";

type NavItem = {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  roles?: Role[];
};

const professionalNav: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/", label: "Feed", icon: Home },
  { href: "/jobs", label: "Opportunities", icon: Briefcase },
  { href: "/network", label: "Network", icon: Users },
  { href: "/messages", label: "Messages", icon: MessageSquare },
  { href: "/notifications", label: "Notifications", icon: Bell },
  { href: "/profile", label: "My Profile", icon: User },
  { href: "/settings", label: "Settings", icon: Settings },
];

const recruiterNav: NavItem[] = [
  { href: "/recruiter", label: "Recruiter Dashboard", icon: LayoutDashboard },
  { href: "/jobs", label: "Manage Jobs", icon: Briefcase },
  { href: "/network", label: "Candidates", icon: UserCheck },
  { href: "/messages", label: "Messages", icon: MessageSquare },
  { href: "/notifications", label: "Notifications", icon: Bell },
  { href: "/profile", label: "Company Profile", icon: User },
  { href: "/settings", label: "Settings", icon: Settings },
];

const adminNav: NavItem[] = [
  { href: "/admin", label: "Admin Dashboard", icon: Shield },
  { href: "/admin", label: "Analytics", icon: BarChart3 },
  { href: "/network", label: "Users", icon: Users },
  { href: "/jobs", label: "All Jobs", icon: Briefcase },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar({ open = false, onClose }: { open?: boolean; onClose?: () => void }) {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  if (!user) return null;

  const navItems =
    user.role === "admin"
      ? adminNav
      : user.role === "recruiter"
      ? recruiterNav
      : professionalNav;

  return (
    <>
    {open && (
      <div className="fixed inset-0 z-30 bg-slate-900/40 md:hidden" onClick={onClose} aria-hidden="true" />
    )}
    <aside
      className={cn(
        "w-64 flex-shrink-0 flex-col border-r border-slate-200 bg-white md:static md:flex",
        open ? "fixed inset-y-0 left-0 z-40 flex shadow-xl" : "hidden"
      )}
    >
      <div className="flex h-16 items-center gap-2.5 border-b border-slate-200 px-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600">
          <Zap className="h-5 w-5 text-white" />
        </div>
        <div>
          <span className="text-lg font-bold tracking-tight text-slate-900">SkillBridge</span>
          <p className="text-[10px] font-medium uppercase tracking-wider text-blue-600">
            {user.role === "admin"
              ? "Admin Console"
              : user.role === "recruiter"
              ? "Recruiter Portal"
              : "Pro Network"}
          </p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href + item.label}
              href={item.href}
              onClick={onClose}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
                isActive
                  ? "bg-blue-50 text-blue-700 shadow-sm"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              <Icon className={cn("h-5 w-5", isActive ? "text-blue-600" : "text-slate-400")} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-slate-200 p-4">
        <div className="mb-3 rounded-lg bg-slate-50 p-3">
          <p className="text-xs font-medium text-slate-500">Signed in as</p>
          <p className="truncate text-sm font-semibold text-slate-900">{user.name}</p>
          <p className="truncate text-xs capitalize text-blue-600">{user.role}</p>
        </div>
        <button
          onClick={logout}
          className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
        >
          <LogOut className="h-4 w-4" />
          Sign out
        </button>
      </div>
    </aside>
    </>
  );
}
