"use client";
import { useEffect, useState } from "react";
import { supa, uploadFile } from "./client";

interface Obj { name: string; url: string }
export function Media() {
  const [files, setFiles] = useState<Obj[]>([]); const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);
  const load = () => supa.storage.from("uploads").list("", { limit: 200, sortBy: { column: "created_at", order: "desc" } }).then(({ data }) => setFiles((data ?? []).filter((o) => o.name !== ".emptyFolderPlaceholder").map((o) => ({ name: o.name, url: supa.storage.from("uploads").getPublicUrl(o.name).data.publicUrl }))));
  useEffect(() => { load(); }, []);
  async function up(e: React.ChangeEvent<HTMLInputElement>) {
    const fl = Array.from(e.target.files ?? []); setBusy(true); setMsg("");
    try { for (const f of fl) await uploadFile(f); setMsg("Uploaded."); load(); } catch (x) { setMsg("Upload failed: " + (x as Error).message + " (max 5 MB; images or PDF)"); }
    setBusy(false); e.target.value = "";
  }
  async function rm(n: string) { if (!confirm("Delete this file? Pages that use it will show a broken image.")) return; await supa.storage.from("uploads").remove([n]); load(); }
  return (
    <div className="space-y-5">
      <div className="card flex flex-wrap items-center gap-3 p-4"><label className="btn-primary cursor-pointer">{busy ? "Uploading..." : "Upload images or PDF"}<input type="file" className="sr-only" multiple accept="image/*,application/pdf" onChange={up} disabled={busy} /></label><p className="text-sm text-muted">Copy a link below and paste it into Content, or upload directly inside the Content editor.</p></div>
      {msg && <p className="text-sm" role="status">{msg}</p>}
      {files.length === 0 ? <p className="card p-6 text-sm text-muted">No files uploaded yet.</p> : (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{files.map((o) => (
          <li key={o.name} className="card overflow-hidden">{/\.pdf$/i.test(o.name) ? <div className="grid h-32 place-items-center bg-raised text-sm text-muted">PDF</div> : /* eslint-disable-next-line @next/next/no-img-element */ <img src={o.url} alt={o.name} loading="lazy" className="h-32 w-full object-cover" />}
            <div className="space-y-2 p-3"><p className="truncate text-xs text-muted" title={o.name}>{o.name}</p><div className="flex gap-2"><button className="chip !min-h-[34px]" onClick={() => navigator.clipboard.writeText(o.url)}>Copy link</button><button className="chip !min-h-[34px] text-warn" onClick={() => rm(o.name)}>Delete</button></div></div></li>))}</ul>)}
    </div>
  );
}
