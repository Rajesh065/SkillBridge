"use client";

import { useState } from "react";
import { Bell, UserPlus, Briefcase, Heart, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";
import { ProtectedRoute } from "@/components/ProtectedRoute";

type Notification = {
  id: number;
  type: "connection" | "job" | "like" | "message";
  text: string;
  time: string;
  read: boolean;
};

const initial: Notification[] = [
  { id: 1, type: "connection", text: "Meera Kapoor accepted your connection request", time: "12 min ago", read: false },
  { id: 2, type: "job", text: "New opportunity matches your profile: Senior Product Designer at NovaFin", time: "1 hour ago", read: false },
  { id: 3, type: "like", text: "Arjun Mehta and 24 others liked your post about design systems", time: "3 hours ago", read: true },
  { id: 4, type: "message", text: "Rahul Verma sent you a message", time: "5 hours ago", read: true },
  { id: 5, type: "connection", text: "You have 5 new connection suggestions", time: "Yesterday", read: true },
  { id: 6, type: "job", text: "Application status update: Frontend Engineer at PixelLabs – Under Review", time: "2 days ago", read: true },
];

const iconMap = {
  connection: UserPlus,
  job: Briefcase,
  like: Heart,
  message: MessageSquare,
};

function NotificationsPageContent() {
  const [notifications, setNotifications] = useState(initial);

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const markRead = (id: number) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const unread = notifications.filter((n) => !n.read).length;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Notifications</h1>
          <p className="mt-1 text-slate-500">
            {unread > 0 ? `${unread} unread` : "You're all caught up"}
          </p>
        </div>
        {unread > 0 && (
          <button
            onClick={markAllRead}
            className="text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            Mark all as read
          </button>
        )}
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        {notifications.map((n) => {
          const Icon = iconMap[n.type];
          return (
            <button
              key={n.id}
              onClick={() => markRead(n.id)}
              className={cn(
                "flex w-full items-start gap-3 border-b border-slate-50 px-5 py-4 text-left transition hover:bg-slate-50 last:border-0",
                !n.read && "bg-blue-50/50"
              )}
            >
              <div
                className={cn(
                  "flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full",
                  n.type === "connection" && "bg-blue-100 text-blue-600",
                  n.type === "job" && "bg-emerald-100 text-emerald-600",
                  n.type === "like" && "bg-rose-100 text-rose-600",
                  n.type === "message" && "bg-violet-100 text-violet-600"
                )}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className={cn("text-sm", !n.read ? "font-medium text-slate-900" : "text-slate-700")}>
                  {n.text}
                </p>
                <p className="mt-1 text-xs text-slate-400">{n.time}</p>
              </div>
              {!n.read && <span className="mt-1.5 h-2.5 w-2.5 rounded-full bg-blue-600" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}


export default function NotificationsPage() {
  return (
    <ProtectedRoute>
      <NotificationsPageContent />
    </ProtectedRoute>
  );
}
