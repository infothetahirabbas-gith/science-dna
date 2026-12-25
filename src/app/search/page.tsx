"use client";
import Link from "next/link";
import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { allRoutes } from "@/lib/routes";
import { articles } from "@/lib/content";

function SearchInner() {
  const params = useSearchParams();
  const [q, setQ] = useState(params.get("q") || "");
  const [type, setType] = useState("All");
  const [diff, setDiff] = useState("All");
  const routes = useMemo(() => allRoutes().filter((r) => r.type !== "admin"), []);
  const types = ["All", ...Array.from(new Set(routes.map((r) => r.type)))];
  const results = routes.filter((r) => {
    const hay = `${r.title} ${r.desc} ${r.path}`.toLowerCase();
    const okQ = q.trim() === "" || q.toLowerCase().split(/\s+/).every((w) => hay.includes(w));
    const okT = type === "All" || r.type === type;
    const art = articles.find((a) => a.path === r.path);
    const okD = diff === "All" || (art && art.difficulty === diff);
    return okQ && okT && okD;
  }).slice(0, 60);
  return (
    <div className="wrap">
      <h1>Search Science / DNA</h1>
      <p className="muted">Searching {routes.length} real pages: articles, topics, glossary terms, scientists, research, questions and tools.</p>
      <input aria-label="Search" placeholder="Try: DNA, CRISPR, gravity, cell, genome..." value={q} onChange={(e) => setQ(e.target.value)} style={{ width: "100%", fontSize: "1.1rem", padding: 16 }} />
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", margin: "14px 0" }}>
        <select aria-label="Content type" value={type} onChange={(e) => setType(e.target.value)}>{types.map((t) => <option key={t}>{t}</option>)}</select>
        <select aria-label="Difficulty" value={diff} onChange={(e) => setDiff(e.target.value)}>{["All", "Beginner", "Intermediate", "Advanced"].map((d) => <option key={d}>{d}</option>)}</select>
        <span className="chip" style={{ alignSelf: "center" }}>{results.length} results</span>
      </div>
      {q.trim() === "" && <p className="card">Type a search term, or browse <Link href="/explore/" style={{ color: "var(--cyan)" }}>Explore</Link> and the <Link href="/interactive-lab/" style={{ color: "var(--cyan)" }}>Interactive Lab</Link>.</p>}
      {q.trim() !== "" && results.length === 0 && <p className="card">No results for "{q}". Try fewer words, check spelling, or browse <Link href="/explore/browse/all-topics/" style={{ color: "var(--cyan)" }}>All Topics</Link>.</p>}
      <div className="grid" style={{ paddingBottom: 30 }}>
        {results.map((r) => (<article key={r.path} className="card">
          <span className="chip">{r.type}</span>
          <h3><Link href={r.path}>{r.title}</Link></h3>
          <p className="muted">{r.desc}</p>
          <p className="muted mono" style={{ fontSize: ".82rem" }}>{r.path}</p>
        </article>))}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return <Suspense fallback={<div className="wrap"><h1>Search</h1></div>}><SearchInner /></Suspense>;
}
