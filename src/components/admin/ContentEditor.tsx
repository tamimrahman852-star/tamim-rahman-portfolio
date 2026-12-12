"use client";
import { useEffect, useState } from "react";
import { supa, uploadFile } from "./client";
import { collections, type Collection, type Field } from "@/lib/schemas";
import { localByKey } from "@/lib/data";

type Item = Record<string, unknown>;
const lines = (v: unknown) => (Array.isArray(v) ? (v as unknown[]).map(String).join("\n") : "");
const toArr = (s: string) => s.split("\n").map((x) => x.trim()).filter(Boolean);

function toDraft(fields: Field[], item: Item): Record<string, string> {
  const d: Record<string, string> = {};
  for (const f of fields) {
    const v = item[f.key];
    if (f.type === "lines" || f.type === "images") d[f.key] = lines(v);
    else if (f.type === "tasks") d[f.key] = ((v as { text: string; done: boolean }[]) ?? []).map((x) => `${x.done ? "[x]" : "[ ]"} ${x.text}`).join("\n");
    else if (f.type === "links") d[f.key] = ((v as { label: string; href: string }[]) ?? []).map((x) => `${x.label} | ${x.href}`).join("\n");
    else if (f.type === "number") d[f.key] = v == null ? "" : String(v);
  }
  return d;
}
function fromDraft(fields: Field[], base: Item, d: Record<string, string>): Item {
  const o: Item = { ...base };
  for (const f of fields) {
    const s = d[f.key];
    if (f.type === "lines" || f.type === "images") o[f.key] = toArr(s ?? "");
    else if (f.type === "tasks") o[f.key] = toArr(s ?? "").map((l) => ({ done: /^\[x\]/i.test(l), text: l.replace(/^\[( |x|X)\]\s*/, "") }));
    else if (f.type === "links") o[f.key] = toArr(s ?? "").map((l) => { const [label, ...r] = l.split("|"); return { label: label.trim(), href: r.join("|").trim() }; }).filter((x) => x.label && x.href);
    else if (f.type === "number") o[f.key] = s === "" || s == null || isNaN(Number(s)) ? null : Number(s);
    else if ((f.type === "text" || f.type === "textarea" || f.type === "image") && o[f.key] === "") delete o[f.key];
  }
  return o;
}

function Upload({ onDone }: { onDone: (url: string) => void }) {
  const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  return (<span><label className="chip cursor-pointer !min-h-[36px]">{busy ? "Uploading..." : "Upload file"}<input type="file" className="sr-only" accept="image/*,application/pdf" disabled={busy} onChange={async (e) => { const f = e.target.files?.[0]; if (!f) return; setBusy(true); setErr(""); try { onDone(await uploadFile(f)); } catch (x) { setErr((x as Error).message); } setBusy(false); e.target.value = ""; }} /></label>{err && <span className="ml-2 text-xs text-warn">{err}</span>}</span>);
}

function Form({ col, item, onSave, onCancel }: { col: Collection; item: Item; onSave: (i: Item) => void; onCancel: () => void }) {
  const [it, setIt] = useState<Item>(item); const [d, setD] = useState(() => toDraft(col.fields, item));
  const setV = (k: string, v: unknown) => setIt((p) => ({ ...p, [k]: v }));
  return (
    <form className="card grid gap-4 p-5" onSubmit={(e) => { e.preventDefault(); onSave(fromDraft(col.fields, it, d)); }}>
      {col.fields.map((f) => {
        const id = "f-" + f.key; const val = (it[f.key] as string) ?? "";
        return (
          <div key={f.key}>
            {f.type === "bool" ? <label className="flex items-center gap-3 text-sm"><input type="checkbox" className="h-4 w-4" checked={!!it[f.key]} onChange={(e) => setV(f.key, e.target.checked)} />{f.label}</label> : (<>
              <label className="label" htmlFor={id}>{f.label}</label>
              {f.type === "text" && <input id={id} className="input" value={val} onChange={(e) => setV(f.key, e.target.value)} />}
              {f.type === "textarea" && <textarea id={id} rows={4} className="input" value={val} onChange={(e) => setV(f.key, e.target.value)} />}
              {f.type === "select" && <select id={id} className="input" value={val} onChange={(e) => setV(f.key, e.target.value)}>{f.options!.map((o) => <option key={o}>{o}</option>)}</select>}
              {f.type === "number" && <input id={id} inputMode="decimal" className="input" value={d[f.key] ?? ""} onChange={(e) => setD({ ...d, [f.key]: e.target.value })} />}
              {(f.type === "lines" || f.type === "tasks" || f.type === "links") && <textarea id={id} rows={5} className="input font-mono text-xs" value={d[f.key] ?? ""} onChange={(e) => setD({ ...d, [f.key]: e.target.value })} />}
              {f.type === "image" && <div className="space-y-2"><input id={id} className="input" placeholder="https://..." value={val} onChange={(e) => setV(f.key, e.target.value)} /><div className="flex items-center gap-3"><Upload onDone={(u) => setV(f.key, u)} />{val && !/\.pdf/i.test(val) && /* eslint-disable-next-line @next/next/no-img-element */ <img src={val} alt="" className="h-12 w-12 rounded-lg object-cover" />}</div></div>}
              {f.type === "images" && <div className="space-y-2"><textarea id={id} rows={3} className="input font-mono text-xs" placeholder="One image URL per line (first one is the cover)" value={d[f.key] ?? ""} onChange={(e) => setD({ ...d, [f.key]: e.target.value })} /><Upload onDone={(u) => setD({ ...d, [f.key]: ((d[f.key] ? d[f.key] + "\n" : "") + u) })} /></div>}
            </>)}
          </div>);
      })}
      <div className="flex gap-2"><button className="btn-primary">Apply changes</button><button type="button" className="btn-ghost" onClick={onCancel}>Cancel</button></div>
    </form>
  );
}

export function ContentEditor() {
  const [ck, setCk] = useState(collections[0].key); const col = collections.find((c) => c.key === ck)!;
  const [items, setItems] = useState<Item[] | Item | null>(null); const [fromDb, setFromDb] = useState(false); const [edit, setEdit] = useState<number | "new" | "single" | null>(null);
  const [dirty, setDirty] = useState(false); const [msg, setMsg] = useState("");
  useEffect(() => {
    setItems(null); setEdit(null); setDirty(false); setMsg("");
    supa.from("content").select("value").eq("key", ck).maybeSingle().then(({ data }) => {
      if (data?.value != null) { setItems(data.value as Item[] | Item); setFromDb(true); }
      else { setItems(JSON.parse(JSON.stringify(localByKey[ck]))); setFromDb(false); }
    });
  }, [ck]);
  if (items === null) return <p className="text-muted">Loading...</p>;

  async function save(next: Item[] | Item) {
    setItems(next); setMsg("Saving...");
    const { error } = await supa.from("content").upsert({ key: ck, value: next, updated_at: new Date().toISOString() });
    if (error) { setMsg("Save failed: " + error.message); return; }
    setFromDb(true); setDirty(false); setMsg("Saved. Refresh the public site to see it.");
  }
  async function reset() { if (!confirm("Remove your edits and go back to the built-in content for this section?")) return; await supa.from("content").delete().eq("key", ck); setMsg("Reset to built-in content."); setItems(JSON.parse(JSON.stringify(localByKey[ck]))); setFromDb(false); }

  const arr = Array.isArray(items) ? items : [];
  const apply = (i: Item) => {
    if (col.single) { setItems(i); setEdit(null); setDirty(true); return; }
    const next = [...arr]; if (edit === "new") next.push(i); else next[edit as number] = i;
    setItems(next); setEdit(null); setDirty(true);
  };
  const move = (i: number, d: number) => { const n = [...arr]; const j = i + d; if (j < 0 || j >= n.length) return; [n[i], n[j]] = [n[j], n[i]]; setItems(n); setDirty(true); };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">{collections.map((c) => <button key={c.key} onClick={() => setCk(c.key)} aria-pressed={ck === c.key} className={`chip !min-h-[38px] !px-4 ${ck === c.key ? "!border-blue !text-ink" : ""}`}>{c.label}</button>)}</div>
      <p className="text-sm text-muted">{fromDb ? "Showing your saved edits." : "Showing the built-in content. Saving creates your editable copy."} Changes appear on the public site after you press <b>Save to website</b>.</p>
      {edit !== null ? (
        <Form col={col} item={col.single ? (items as Item) : edit === "new" ? { ...col.blank } : arr[edit as number]} onSave={apply} onCancel={() => setEdit(null)} />
      ) : (
        <>
          {col.single ? <button className="btn-primary" onClick={() => setEdit("single")}>Edit profile & contact</button> : (<>
            <button className="btn-primary" onClick={() => setEdit("new")}>Add new</button>
            {arr.length === 0 ? <p className="card p-6 text-sm text-muted">Nothing here yet.</p> : <ul className="space-y-2">{arr.map((it, i) => (
              <li key={i} className="card flex flex-wrap items-center justify-between gap-3 p-3"><span className="min-w-0 truncate font-medium">{String(it[col.titleKey] || "(untitled)")}{it.published === false && <span className="chip ml-2">draft</span>}</span>
                <span className="flex gap-1.5"><button className="chip !min-h-[34px]" onClick={() => move(i, -1)} aria-label="Move up">↑</button><button className="chip !min-h-[34px]" onClick={() => move(i, 1)} aria-label="Move down">↓</button><button className="chip !min-h-[34px]" onClick={() => setEdit(i)}>Edit</button><button className="chip !min-h-[34px] text-warn" onClick={() => { if (confirm("Delete this item?")) { setItems(arr.filter((_, j) => j !== i)); setDirty(true); } }}>Delete</button></span></li>))}</ul>}
          </>)}
          <div className="flex flex-wrap items-center gap-3 border-t border-line pt-5">
            <button className="btn-primary" disabled={!dirty} onClick={() => save(items)}>Save to website</button>
            {fromDb && <button className="btn-ghost" onClick={reset}>Reset to built-in</button>}
            {dirty && <span className="text-sm text-warn">Unsaved changes</span>}<span className="text-sm" role="status">{msg}</span>
          </div>
        </>
      )}
    </div>
  );
}
