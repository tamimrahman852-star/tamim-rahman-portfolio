"use client";
import { useEffect, useState } from "react";
import { supa } from "./client";
import { mailLink, waLink } from "@/lib/utils";

interface Msg { id: string; created_at: string; name: string; email: string; whatsapp: string | null; company: string | null; project_type: string | null; budget: string | null; deadline: string | null; message: string; reference_links: string | null; status: "new" | "read" | "replied" | "archived"; admin_notes: string | null }
const statuses = ["new", "read", "replied", "archived"] as const;

export function Messages() {
  const [rows, setRows] = useState<Msg[]>([]); const [sel, setSel] = useState<Msg | null>(null); const [f, setF] = useState<string>("all"); const [err, setErr] = useState(""); const [notes, setNotes] = useState("");
  const load = () => supa.from("messages").select("*").order("created_at", { ascending: false }).limit(500).then(({ data, error }) => { if (error) setErr(error.message); else setRows((data as Msg[]) ?? []); });
  useEffect(() => { load(); }, []);
  const open = (m: Msg) => { setSel(m); setNotes(m.admin_notes ?? ""); if (m.status === "new") update(m, { status: "read" }); };
  async function update(m: Msg, patch: Partial<Msg>) {
    const { error } = await supa.from("messages").update(patch).eq("id", m.id); if (error) { setErr(error.message); return; }
    const n = { ...m, ...patch }; setRows((r) => r.map((x) => (x.id === m.id ? n : x))); setSel((s) => (s && s.id === m.id ? n : s));
  }
  async function del(m: Msg) { if (!confirm("Delete this message permanently?")) return; await supa.from("messages").delete().eq("id", m.id); setSel(null); load(); }
  const list = rows.filter((r) => f === "all" || r.status === f);
  const reply = (m: Msg) => `Hello ${m.name},\n\nThank you for contacting me about your ${m.project_type ?? "project"}.\n\n`;
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
      <div>
        <div className="mb-3 flex flex-wrap gap-2">{["all", ...statuses].map((s) => <button key={s} onClick={() => setF(s)} aria-pressed={f === s} className={`chip !min-h-[36px] ${f === s ? "!border-blue !text-ink" : ""}`}>{s}{s === "new" ? ` (${rows.filter((r) => r.status === "new").length})` : ""}</button>)}</div>
        {err && <p className="mb-2 text-sm text-warn">{err}</p>}
        {list.length === 0 ? <p className="card p-6 text-sm text-muted">No messages here yet.</p> : <ul className="space-y-2">{list.map((m) => (
          <li key={m.id}><button onClick={() => open(m)} className={`card w-full p-3 text-left hover:border-blue ${sel?.id === m.id ? "!border-blue" : ""}`}>
            <div className="flex items-center justify-between gap-2"><span className="font-medium">{m.name}</span><span className={`chip ${m.status === "new" ? "!border-blue !text-blue" : ""}`}>{m.status}</span></div>
            <p className="mt-1 truncate text-sm text-muted">{m.message}</p><p className="mt-1 text-xs text-muted">{new Date(m.created_at).toLocaleString()}</p></button></li>))}</ul>}
      </div>
      <div>
        {!sel ? <p className="card p-6 text-sm text-muted">Select a message to read and reply.</p> : (
          <div className="card space-y-4 p-5">
            <div><h2 className="text-lg font-semibold">{sel.name}</h2><p className="text-sm text-muted">{sel.email}{sel.whatsapp ? ` · ${sel.whatsapp}` : ""}{sel.company ? ` · ${sel.company}` : ""}</p></div>
            <dl className="grid gap-2 text-sm sm:grid-cols-3"><div><dt className="text-muted">Type</dt><dd>{sel.project_type || "-"}</dd></div><div><dt className="text-muted">Budget</dt><dd>{sel.budget || "-"}</dd></div><div><dt className="text-muted">Deadline</dt><dd>{sel.deadline || "-"}</dd></div></dl>
            <p className="whitespace-pre-wrap rounded-xl border border-line bg-bg p-4 text-sm leading-relaxed">{sel.message}</p>
            {sel.reference_links && <p className="text-sm text-muted">Links: {sel.reference_links}</p>}
            <div className="flex flex-wrap gap-2">
              <a className="btn-primary !min-h-[42px]" href={mailLink(`Re: your project enquiry`, reply(sel), sel.email)} onClick={() => update(sel, { status: "replied" })}>Reply by email</a>
              {sel.whatsapp && <a className="btn-ghost !min-h-[42px]" target="_blank" rel="noopener noreferrer" href={waLink(reply(sel), sel.whatsapp)} onClick={() => update(sel, { status: "replied" })}>Reply on WhatsApp</a>}
            </div>
            <p className="text-xs text-muted">Replies open in your own email or WhatsApp app and the message is marked as replied.</p>
            <div className="flex flex-wrap gap-2">{statuses.map((s) => <button key={s} onClick={() => update(sel, { status: s })} aria-pressed={sel.status === s} className={`chip !min-h-[36px] ${sel.status === s ? "!border-blue !text-ink" : ""}`}>{s}</button>)}</div>
            <div><label className="label" htmlFor="notes">Private notes</label><textarea id="notes" rows={3} className="input" value={notes} onChange={(e) => setNotes(e.target.value)} /><div className="mt-2 flex gap-2"><button className="btn-ghost !min-h-[40px]" onClick={() => update(sel, { admin_notes: notes })}>Save notes</button><button className="btn-ghost !min-h-[40px] text-warn" onClick={() => del(sel)}>Delete</button></div></div>
          </div>)}
      </div>
    </div>
  );
}
