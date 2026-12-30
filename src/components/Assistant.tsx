"use client";
import { useState } from "react";
import Link from "next/link";
import { api, fmtBDT } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { useToast } from "./ui";

type Msg = { role: string; text: string; listings?: any[] };

export default function Assistant() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: "ai", text: "Hi! I'm the Bechedaw Assistant. Tell me what you need — e.g. \"used iPhone under 30000 in Dhaka\"." },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const { user } = useAuth();
  const { push } = useToast();

  const send = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const m = input.trim();
    if (!m || busy) return;
    if (!user) {
      push("Please log in to chat with the assistant", false);
      return;
    }
    setMsgs((s) => [...s, { role: "me", text: m }]);
    setInput("");
    setBusy(true);
    try {
      const d = await api<any>("/ai/chat", { method: "POST", body: JSON.stringify({ message: m }) });
      setMsgs((s) => [...s, { role: "ai", text: d.reply, listings: d.listings }]);
    } catch (err: any) {
      setMsgs((s) => [...s, { role: "ai", text: err?.message || "The assistant is unavailable right now." }]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-5 right-5 z-[105] bg-teal-700 hover:bg-teal-800 text-white pl-3 pr-4 py-3 rounded-full shadow-xl font-bold flex items-center gap-2"
      >
        🤖 <span className="hidden sm:inline text-sm">Bechedaw Assistant</span>
      </button>
      {open && (
        <div
          className="fixed bottom-20 right-4 sm:right-5 z-[105] w-[calc(100vw-2rem)] max-w-sm bg-white rounded-2xl shadow-2xl border border-zinc-200 flex flex-col overflow-hidden"
          style={{ height: 480 }}
        >
          <div className="bg-teal-800 text-white px-4 py-3 font-bold flex justify-between">
            <span>Bechedaw Assistant</span>
            <button onClick={() => setOpen(false)}>✕</button>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-2 bg-zinc-50">
            {msgs.map((m, i) => (
              <div key={i} className={m.role === "me" ? "text-right" : ""}>
                <div
                  className={
                    m.role === "me"
                      ? "inline-block max-w-[88%] px-3 py-2 rounded-2xl text-sm whitespace-pre-wrap bg-teal-700 text-white rounded-br-sm"
                      : "inline-block max-w-[88%] px-3 py-2 rounded-2xl text-sm whitespace-pre-wrap bg-white border border-zinc-200 rounded-bl-sm"
                  }
                >
                  {m.text}
                  {m.listings?.map((l: any) => (
                    <Link
                      key={l.id}
                      href={`/listings/${l.id}`}
                      onClick={() => setOpen(false)}
                      className="block mt-2 bg-teal-50 hover:bg-teal-100 rounded-lg p-2 text-left"
                    >
                      <span className="font-semibold text-teal-900 block truncate">{l.title}</span>
                      <span className="text-teal-700 font-bold">{fmtBDT(l.price)}</span>{" "}
                      <span className="text-zinc-500">· {l.condition} · {l.location}</span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
            {busy && (
              <div className="text-sm text-zinc-500 px-2">
                Assistant is thinking… <span className="animate-pulse">●●●</span>
              </div>
            )}
          </div>
          <form onSubmit={send} className="flex border-t border-zinc-200">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Describe what you need…"
              className="flex-1 px-3 py-3 text-sm focus:outline-none"
            />
            <button className="bg-teal-700 text-white px-4 font-bold text-sm" disabled={busy}>
              Send
            </button>
          </form>
        </div>
      )}
    </>
  );
}
