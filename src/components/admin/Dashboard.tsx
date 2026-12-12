"use client";
import { useEffect, useState } from "react";
import { supa } from "./client";

interface Row { name: string; n: number }
interface Stats { pageviews: number; visitors: number; sessions: number; today: number; online: number; new_messages: number; daily: { day: string; views: number; visitors: number }[]; pages: Row[]; events: Row[]; referrers: Row[]; devices: Row[]; timezones: Row[]; languages: Row[] }

const Card = ({ label, value }: { label: string; value: number }) => <div className="card p-4"><p className="text-xs text-muted">{label}</p><p className="mt-1 text-2xl font-semibold">{value.toLocaleString()}</p></div>;
const Table = ({ title, rows, empty = "No data yet" }: { title: string; rows: Row[]; empty?: string }) => (
  <div className="card p-4"><h3 className="mb-3 text-sm font-medium">{title}</h3>
    {rows.length === 0 ? <p className="text-sm text-muted">{empty}</p> : <ul className="space-y-1.5 text-sm">{rows.map((r) => <li key={r.name} className="flex justify-between gap-3"><span className="truncate text-muted" title={r.name}>{r.name}</span><span>{r.n}</span></li>)}</ul>}
  </div>);

export function Dashboard() {
  const [days, setDays] = useState(30); const [s, setS] = useState<Stats | null>(null); const [err, setErr] = useState("");
  const load = () => { setErr(""); supa.rpc("admin_stats", { days }).then(({ data, error }) => { if (error) setErr(error.message); else setS(data as Stats); }); };
  useEffect(load, [days]); // eslint-disable-line react-hooks/exhaustive-deps
  if (err) return <p className="card p-6 text-warn">Could not load the report: {err}. Did you run supabase/schema.sql?</p>;
  if (!s) return <p className="text-muted">Loading report...</p>;
  const max = Math.max(1, ...s.daily.map((d) => d.views));
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        {[7, 30, 90].map((d) => <button key={d} onClick={() => setDays(d)} aria-pressed={days === d} className={`chip !min-h-[38px] !px-4 ${days === d ? "!border-blue !text-ink" : ""}`}>Last {d} days</button>)}
        <button onClick={load} className="chip !min-h-[38px] !px-4">Refresh</button>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
        <Card label="Online now (5 min)" value={s.online} /><Card label="Visitors today" value={s.today} /><Card label="Unique visitors" value={s.visitors} />
        <Card label="Sessions" value={s.sessions} /><Card label="Page views" value={s.pageviews} /><Card label="New messages" value={s.new_messages} />
      </div>
      <div className="card p-4"><h3 className="mb-4 text-sm font-medium">Page views per day</h3>
        {s.daily.length === 0 ? <p className="text-sm text-muted">No visits recorded yet.</p> : (
          <div className="flex h-40 items-end gap-1 overflow-x-auto" role="img" aria-label="Daily page views chart">
            {s.daily.map((d) => <div key={d.day} className="group flex min-w-[10px] flex-1 flex-col items-center justify-end" title={`${d.day}: ${d.views} views, ${d.visitors} visitors`}><div className="w-full rounded-t" style={{ height: `${(d.views / max) * 100}%`, minHeight: 3, background: "linear-gradient(rgb(var(--violet)), rgb(var(--blue)))" }} /></div>)}
          </div>)}
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Table title="Top pages" rows={s.pages} /><Table title="What visitors did (button clicks, forms, views)" rows={s.events} /><Table title="Where they came from" rows={s.referrers} empty="Mostly direct visits" />
        <Table title="Devices (unique visitors)" rows={s.devices} /><Table title="Time zones (approximate location)" rows={s.timezones} /><Table title="Browser languages" rows={s.languages} />
      </div>
      <p className="text-xs text-muted">Country is estimated from the visitor&apos;s time zone. IP addresses are not stored. Your own visits are not counted while you are signed in on this browser.</p>
    </div>
  );
}
