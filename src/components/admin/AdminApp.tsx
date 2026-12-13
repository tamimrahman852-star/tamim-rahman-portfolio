"use client";
import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { sbEnabled } from "@/lib/supabase";
import { supa } from "./client";
import { Dashboard } from "./Dashboard";
import { Messages } from "./Messages";
import { ContentEditor } from "./ContentEditor";
import { Media } from "./Media";

const ADMIN_EMAIL = "tamimrahman852@gmail.com"; // only this account can open the admin panel
const tabs = ["Dashboard", "Messages", "Content", "Media"] as const;

export function AdminApp() {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [tab, setTab] = useState<(typeof tabs)[number]>("Dashboard");
  const [email, setEmail] = useState(""); const [pw, setPw] = useState(""); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!sbEnabled) { setReady(true); return; }
    supa.auth.getSession().then(({ data }) => { setSession(data.session); setReady(true); });
    const { data: sub } = supa.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);
  useEffect(() => {
    if (!session) { setIsAdmin(null); return; }
    if (session.user.email?.toLowerCase() !== ADMIN_EMAIL) { setIsAdmin(false); return; }
    supa.from("admins").select("user_id").maybeSingle().then(({ data }) => { setIsAdmin(!!data); if (data) try { localStorage.setItem("notrack", "1"); } catch {} });
  }, [session]);

  async function login(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr("");
    const { error } = await supa.auth.signInWithPassword({ email, password: pw });
    if (error) setErr("Login failed: " + error.message); setBusy(false);
  }
  const wrap = "container-x max-w-md pt-28 pb-20 sm:pt-36";

  if (!ready) return <div className={wrap}><p className="text-muted">Loading...</p></div>;
  if (!sbEnabled) return <div className={wrap}><h1 className="h-section mb-3">Admin</h1><p className="card p-6 text-muted">The backend is not connected yet. Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> (see README), then rebuild the site.</p></div>;
  if (!session) return (
    <div className={wrap}><h1 className="h-section mb-6">Admin login</h1>
      <form onSubmit={login} className="card grid gap-4 p-6">
        <div><label className="label" htmlFor="ae">Email</label><input id="ae" type="email" autoComplete="username" className="input" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
        <div><label className="label" htmlFor="ap">Password</label><input id="ap" type="password" autoComplete="current-password" className="input" value={pw} onChange={(e) => setPw(e.target.value)} required /></div>
        {err && <p className="text-sm text-warn" role="alert">{err}</p>}
        <button className="btn-primary" disabled={busy}>{busy ? "Signing in..." : "Sign in"}</button>
      </form></div>
  );
  if (isAdmin === null) return <div className={wrap}><p className="text-muted">Checking access...</p></div>;
  if (!isAdmin) return <div className={wrap}><h1 className="h-section mb-3">No access</h1><p className="card p-6 text-muted">This account is not allowed to use the admin panel. Only the site owner can.</p><button className="btn-ghost mt-4" onClick={() => supa.auth.signOut()}>Sign out</button></div>;

  return (
    <div className="container-x pt-24 pb-20 sm:pt-28">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold">Admin panel</h1>
        <div className="flex items-center gap-2 text-sm text-muted"><span className="hidden sm:inline">{session.user.email}</span><button className="btn-ghost !min-h-[40px]" onClick={() => supa.auth.signOut()}>Sign out</button></div>
      </div>
      <div className="mb-8 flex flex-wrap gap-2" role="tablist">{tabs.map((x) => <button key={x} role="tab" aria-selected={tab === x} onClick={() => setTab(x)} className={`chip !min-h-[42px] !px-5 text-sm ${tab === x ? "!border-blue !text-ink" : ""}`}>{x}</button>)}</div>
      {tab === "Dashboard" && <Dashboard />}{tab === "Messages" && <Messages />}{tab === "Content" && <ContentEditor />}{tab === "Media" && <Media />}
    </div>
  );
}
