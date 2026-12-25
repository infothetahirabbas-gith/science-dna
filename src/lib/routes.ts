import { sections, allGroups, allSubs, tools, staticPages } from "./site";
import { articles, glossary, scientists, research, questions } from "./content";

export type RouteInfo = { path: string; title: string; desc: string; type: string; index: boolean };

export function allRoutes(): RouteInfo[] {
  const r: RouteInfo[] = [{ path: "/", title: "Science / DNA", desc: "Explore the Science Behind Everything.", type: "home", index: true }];
  for (const s of sections) r.push({ path: `/${s.slug}/`, title: s.name, desc: s.desc, type: "hub", index: true });
  for (const { s, g, path } of allGroups) r.push({ path, title: `${g.name} | ${s.name}`, desc: g.desc, type: "group", index: true });
  for (const { s, g, sub, path } of allSubs) {
    const hasArticle = articles.some((a) => a.path.startsWith(path));
    r.push({ path, title: `${sub.name} | ${g.name}`, desc: sub.desc, type: "subcategory", index: hasArticle });
  }
  for (const a of articles) r.push({ path: a.path, title: a.title, desc: a.dek, type: "article", index: true });
  r.push({ path: "/glossary/", title: "Science Glossary: DNA, Genetics and Biology Terms Defined", desc: `Plain-language definitions of ${glossary.length} scientific terms across DNA, genetics, genomics, cell and molecular biology, the human body and more, with alphabetical browsing and search.`, type: "glossary-index", index: true });
  for (const g of glossary) r.push({ path: `/glossary/${g.slug}/`, title: `${g.term}: Definition`, desc: g.definition, type: "glossary", index: true });
  for (const s of scientists) r.push({ path: `/scientists/${s.slug}/`, title: s.name, desc: s.knownFor, type: "scientist", index: true });
  for (const x of research) r.push({ path: `/research/${x.slug}/`, title: x.title, desc: x.summary, type: "research", index: true });
  for (const q of questions) r.push({ path: `/questions/${q.slug}/`, title: q.q, desc: q.short, type: "question", index: true });
  r.push({ path: "/interactive-lab/", title: "Interactive Science Lab", desc: "Working interactive tools: DNA, cells, periodic table, brain, solar system, quiz and more.", type: "lab", index: true });
  for (const t of tools) r.push({ path: t.path, title: t.name, desc: t.desc, type: "tool", index: true });
  for (const [slug, p] of Object.entries(staticPages)) r.push({ path: `/${slug}/`, title: p.title, desc: p.desc, type: "static", index: slug !== "account" });
  r.push({ path: "/search/", title: "Search", desc: "Search articles, topics, terms, scientists and research.", type: "search", index: false });
  r.push({ path: "/admin/", title: "Admin Dashboard", desc: "CMS dashboard. Database and authentication are not connected yet.", type: "admin", index: false });
  r.push({ path: "/authors/editorial-team/", title: "Science / DNA Editorial Team", desc: "Author archive for the editorial team.", type: "author", index: true });
  // dedupe by path (article path may equal a subcategory path)
  const seen = new Map<string, RouteInfo>();
  for (const x of r) { const prev = seen.get(x.path); if (!prev || (x.type === "article" && prev.type !== "article")) seen.set(x.path, x); }
  return [...seen.values()];
}

export const indexableRoutes = () => allRoutes().filter((r) => r.index);
