import type { Metadata } from "next";
export const metadata: Metadata = { title: "Page Not Found", robots: { index: false, follow: true } };
import Link from "next/link";
export default function NotFound() {
  return (<div className="wrap" style={{ padding: "70px 20px", textAlign: "center" }}>
    <p className="eyebrow">404</p><h1>This page evolved away.</h1>
    <p className="muted">The page you requested does not exist. Search the platform or start from a main topic.</p>
    <p style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
      <Link className="btn" href="/search/">Search</Link><Link className="btn-ghost" href="/">Home</Link>
      <Link className="btn-ghost" href="/dna-genetics/">DNA &amp; Genetics</Link><Link className="btn-ghost" href="/interactive-lab/">Interactive Lab</Link>
    </p></div>);
}
