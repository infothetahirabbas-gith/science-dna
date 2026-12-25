import type { Metadata } from "next";
import { allRoutes } from "@/lib/routes";
import { articles, glossary, scientists, research } from "@/lib/content";

export const metadata: Metadata = { title: "Admin Dashboard", robots: { index: false, follow: false } };

const sections19 = ["Dashboard", "Articles", "Categories", "Subcategories", "Tags", "Authors", "Scientists", "Research & Discoveries", "Glossary", "Media Library", "Citations", "Newsletter", "Redirects", "Revisions", "Interactive Tools", "Users & Roles", "SEO Settings", "Integrations", "System Status"];
const workflow = ["Draft", "Editorial Review", "Scientific Review", "Approved", "Scheduled", "Published", "Archived"];

export default function Admin() {
  const routes = allRoutes();
  return (
    <div className="wrap" style={{ paddingBottom: 40 }}>
      <p className="eyebrow">CMS</p>
      <h1>Admin Dashboard</h1>
      <div className="card" style={{ borderColor: "#fbbf24" }}>
        <h3>Honest connection state</h3>
        <p>Database (DATABASE_URL) and authentication are <b>not connected yet</b>. This dashboard shows real content counts from the structured content layer, but it cannot log anyone in, save edits or publish. No fake success is shown. Connect PostgreSQL and an auth provider to activate editing, roles and workflow persistence. Schema: <span className="mono">db/schema.sql</span> in the repository.</p>
      </div>
      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", margin: "20px 0" }}>
        {[["Total routes", routes.length], ["Indexable pages", routes.filter((r) => r.index).length], ["Articles", articles.length], ["Glossary terms", glossary.length], ["Scientists", scientists.length], ["Research items", research.length]].map(([label, n]) => (
          <div key={label as string} className="card"><b style={{ fontSize: "2rem", color: "var(--cyan)" }}>{n as number}</b><p className="muted" style={{ margin: 0 }}>{label as string}</p></div>
        ))}
      </div>
      <h2>CMS sections (19)</h2>
      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(210px,1fr))" }}>
        {sections19.map((s) => <div key={s} className="card"><h3>{s}</h3><p className="muted">Planned module. Activates with database and auth.</p></div>)}
      </div>
      <h2>Editorial workflow</h2>
      <p>{workflow.map((w, i) => <span key={w}><span className="chip">{w}</span>{i < workflow.length - 1 ? " → " : ""}</span>)}</p>
      <p className="muted">Roles: Author, Editor, Scientific Reviewer, Admin. A scientific-review badge appears on an article only when a completed review record exists. Editor supports headings, lists, tables, images with captions, citations, related content, table of contents, FAQ and callouts once connected.</p>
      <h2>Integrations status</h2>
      <table><thead><tr><th>Provider</th><th>Status</th><th>Needs</th></tr></thead><tbody>
        <tr><td>PubChem (NIH) periodic table</td><td>Working: dataset imported and verified 2026-12-25</td><td>Nothing</td></tr>
        <tr><td>NASA, ESA, USGS, NOAA</td><td>Planned, not claimed working</td><td>API keys where required, server-side caching</td></tr>
        <tr><td>NCBI, PubMed, Ensembl, Europe PMC</td><td>Planned, not claimed working</td><td>Rate-limit handling, attribution, no individual genomic data</td></tr>
        <tr><td>Newsletter, contact, accounts</td><td>Not connected</td><td>Provider selection by owner</td></tr>
      </tbody></table>
    </div>
  );
}
