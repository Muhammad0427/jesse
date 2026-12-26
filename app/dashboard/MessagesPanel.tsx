"use client";
import { useEffect, useState } from "react";
import { AlertCircle, Loader2 } from "lucide-react";
import { getToken } from "@/lib/auth";
import type { ContactMessage } from "@/lib/messages";

export default function MessagesPanel() {
  const [messages, setMessages] = useState<ContactMessage[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/contact", { headers: { Authorization: `Bearer ${getToken()}` } });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to load messages");
        if (active) setMessages(data.messages);
      } catch (err) {
        if (active) setError(err instanceof Error ? err.message : "Failed to load messages");
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="mt-8 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
        <h2 className="font-semibold text-slate-800">Website Messages</h2>
        <span className="text-xs text-slate-500">Newest first, up to 200</span>
      </div>

      {error ? (
        <div className="px-6 py-6 text-sm text-red-600 flex items-center gap-2">
          <AlertCircle size={14} /> {error}
        </div>
      ) : !messages ? (
        <div className="py-12 flex justify-center">
          <Loader2 className="animate-spin text-blue-600" size={24} />
        </div>
      ) : messages.length === 0 ? (
        <div className="px-6 py-10 text-center text-sm text-slate-500">
          No messages yet. Contact and Get Started form submissions appear here.
        </div>
      ) : (
        <ul className="divide-y divide-slate-100">
          {messages.map((m) => (
            <li key={m.id} className="px-6 py-4 text-sm">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <p className="font-medium text-slate-800">
                  {m.name}
                  {m.role && `, ${m.role}`} · {m.organization}
                </p>
                <time dateTime={m.createdAt} className="text-xs text-slate-500">
                  {new Date(m.createdAt).toLocaleString()}
                </time>
              </div>
              <p className="mt-1 text-slate-500">
                <a href={`mailto:${m.email}`} className="text-blue-700 hover:underline break-all">{m.email}</a>
                {m.topic && ` · ${m.topic}`}
              </p>
              {m.message && <p className="mt-2 text-slate-700 whitespace-pre-wrap break-words">{m.message}</p>}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
