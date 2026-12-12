import Link from "next/link";
export default function NotFound() {
  return (<div className="container-x grid min-h-[70vh] place-items-center pt-24 text-center"><div><p className="text-sm text-muted">Error 404</p><h1 className="h-section mt-2">This page does not exist</h1><p className="lead mx-auto mt-3">The link may be old or mistyped.</p><div className="mt-6 flex justify-center gap-3"><Link href="/" className="btn-primary">Back to home</Link><Link href="/blog/" className="btn-ghost">Knowledge center</Link></div></div></div>);
}
