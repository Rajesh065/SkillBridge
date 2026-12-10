"use client";

import { useState } from "react";
import { Search, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { ProtectedRoute } from "@/components/ProtectedRoute";

const conversations = [
  { id: 1, name: "Meera Kapoor", role: "Head of Design @ Swiggy", last: "Sounds good, let's schedule for Thursday", time: "10m", unread: 2 },
  { id: 2, name: "Arjun Mehta", role: "Senior Frontend @ Stripe", last: "I shared the performance doc with you", time: "1h", unread: 0 },
  { id: 3, name: "Sneha Patel", role: "Product Manager", last: "Thanks for the intro!", time: "3h", unread: 0 },
  { id: 4, name: "Rahul Verma", role: "EM @ Razorpay", last: "Happy to chat about the role", time: "Yesterday", unread: 1 },
];

const mockThread = [
  { id: 1, fromMe: false, text: "Hey Priya! Saw your profile and loved the case studies.", time: "09:12" },
  { id: 2, fromMe: true, text: "Thanks Meera! Appreciate you reaching out.", time: "09:15" },
  { id: 3, fromMe: false, text: "We're hiring for a Senior Designer role. Would you be open to a quick chat?", time: "09:18" },
  { id: 4, fromMe: true, text: "Definitely interested. Happy to learn more about the team and problems.", time: "09:22" },
  { id: 5, fromMe: false, text: "Sounds good, let's schedule for Thursday", time: "09:25" },
];

function MessagesPageContent() {
  const [active, setActive] = useState(1);
  const [message, setMessage] = useState("");
  const [thread, setThread] = useState(mockThread);

  const send = () => {
    if (!message.trim()) return;
    setThread([...thread, { id: Date.now(), fromMe: true, text: message.trim(), time: "Now" }]);
    setMessage("");
  };

  return (
    <div className="mx-auto flex h-[calc(100vh-8rem)] max-w-5xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      {/* Conversation list */}
      <div className="w-80 flex-shrink-0 border-r border-slate-200">
        <div className="border-b border-slate-100 p-4">
          <h1 className="text-lg font-semibold text-slate-900">Messages</h1>
          <div className="relative mt-3">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search conversations..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm outline-none focus:border-blue-500"
            />
          </div>
        </div>
        <div className="overflow-y-auto">
          {conversations.map((c) => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              className={cn(
                "flex w-full items-start gap-3 border-b border-slate-50 px-4 py-3 text-left transition hover:bg-slate-50",
                active === c.id && "bg-blue-50"
              )}
            >
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-slate-200 text-sm font-semibold text-slate-700">
                {c.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <p className="truncate text-sm font-medium text-slate-900">{c.name}</p>
                  <span className="text-xs text-slate-400">{c.time}</span>
                </div>
                <p className="truncate text-xs text-slate-500">{c.role}</p>
                <p className="mt-0.5 truncate text-xs text-slate-600">{c.last}</p>
              </div>
              {c.unread > 0 && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white">
                  {c.unread}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Thread */}
      <div className="flex flex-1 flex-col">
        <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200 text-sm font-semibold">
            MK
          </div>
          <div>
            <p className="font-medium text-slate-900">Meera Kapoor</p>
            <p className="text-xs text-slate-500">Head of Design @ Swiggy</p>
          </div>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-5">
          {thread.map((m) => (
            <div key={m.id} className={cn("flex", m.fromMe ? "justify-end" : "justify-start")}>
              <div
                className={cn(
                  "max-w-[70%] rounded-2xl px-4 py-2.5 text-sm",
                  m.fromMe ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-800"
                )}
              >
                {m.text}
                <p className={cn("mt-1 text-[10px]", m.fromMe ? "text-blue-200" : "text-slate-400")}>
                  {m.time}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-100 p-4">
          <div className="flex gap-2">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Type a message..."
              className="flex-1 rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:bg-white"
            />
            <button
              onClick={send}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white hover:bg-blue-700"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


export default function MessagesPage() {
  return (
    <ProtectedRoute>
      <MessagesPageContent />
    </ProtectedRoute>
  );
}
