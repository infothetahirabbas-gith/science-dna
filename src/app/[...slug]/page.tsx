import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { sections, tools, staticPages, site } from "@/lib/site";
import { articles, glossary, scientists, research, questions } from "@/lib/content";
import { allRoutes } from "@/lib/routes";
import { Credit, ImageCard, Reveal, SciImg } from "@/components/visual";
import { articleImage, hubImage, img, researchImage, scientistImage, sectionImage, toolImage } from "@/lib/images";
import {
  DnaExplorer, CellExplorer, PeriodicTable, BrainExplorer, SolarSystem, TimelineTool, QuizTool,
  UnitConverter, Punnett, GlossarySearch, ResearchExplorer, MolecularLibrary, QuestionExplorer,
  NewsletterForm, ContactForm,
} from "@/components/tools";

export const dynamicParams = false;

export function generateStaticParams() {
  return allRoutes()
    .filter((r) => r.path !== "/" && r.type !== "search" && r.type !== "admin")
    .map((r) => ({ slug: r.path.replace(/^\/|\/$/g, "").split("/") }));
}

function routeOf(slug: string[]) { return "/" + slug.join("/") + "/"; }

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const { slug } = await params;
  const path = routeOf(slug);
  const r = allRoutes().find((x) => x.path === path);
  if (!r) return {};
  const art = articles.find((a) => a.path === path);
  const og = art ? img(articleImage[art.slug] || "lab") : null;
  const metaDesc = r.desc.length > 160 ? r.desc.slice(0, 157).replace(/\s+\S*$/, "") + "..." : r.desc;
  return {
    title: r.title, description: metaDesc, keywords: art?.keywords,
    alternates: { canonical: path },
    robots: r.index ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: { title: r.title, description: metaDesc, url: site.url + path, type: r.type === "article" ? "article" : "website", images: [og ? { url: og.url, width: 1280, height: 720, alt: og.alt } : { url: "/og-image.png", width: 1200, height: 630, alt: "Science / DNA" }] },
  };
}

function Crumb({ items }: { items: [string, string][] }) {
  return (<nav className="crumb" aria-label="Breadcrumb">
    <Link href="/">Home</Link>
    {items.map(([label, href]) => <span key={href}> {"›"} <Link href={href}>{label}</Link></span>)}
  </nav>);
}

function Schema({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

const toolComponents: Record<string, () => React.ReactNode> = {
  "dna-explorer": () => <DnaExplorer />, "cell-explorer": () => <CellExplorer />,
  "periodic-table": () => <PeriodicTable />, "brain-explorer": () => <BrainExplorer />,
  "solar-system-explorer": () => <SolarSystem />, "science-timeline": () => <TimelineTool />,
  quiz: () => <QuizTool />, "unit-converter": () => <UnitConverter />,
  "punnett-square": () => <Punnett />, "glossary-search": () => <GlossarySearch />,
  "research-explorer": () => <ResearchExplorer />, "molecular-visual-library": () => <MolecularLibrary />,
  "question-explorer": () => <QuestionExplorer />,
};

export default async function Page({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const path = routeOf(slug);

  // Article template
  const article = articles.find((a) => a.path === path);
  if (article) {
    const related = articles.filter((a) => a.slug !== article.slug && (a.category === article.category || a.subcategory === article.subcategory)).slice(0, 3);
    const crumbs: [string, string][] = slug.slice(0, -1).map((part, i) => {
      const p = "/" + slug.slice(0, i + 1).join("/") + "/";
      const sec = sections.find((s) => s.slug === part);
      const grp = sections.flatMap((s) => s.groups).find((g) => g.slug === part);
      const sub = sections.flatMap((s) => s.groups.flatMap((g) => g.subs)).find((x) => x.slug === part);
      return [sec?.name || grp?.name || sub?.name || part, p];
    });
    return (<div className="wrap">
      <Crumb items={[...crumbs, [article.title, path]]} />
      <Schema data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: site.url + "/" }, ...[...crumbs, [article.title, path] as [string, string]].map(([name, href], i) => ({ "@type": "ListItem", position: i + 2, name, item: site.url + href }))] }} />
      <Schema data={{ "@context": "https://schema.org", "@type": "Article", headline: article.title, description: article.dek, dateModified: article.updated, author: { "@type": "Organization", name: "Science / DNA Editorial Team" }, publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: site.url + "/logo-mark.png" } }, mainEntityOfPage: site.url + path }} />
      <article className="prose" style={{ paddingBottom: 30 }}>
        <p className="eyebrow">{article.category} · {article.subcategory}</p>
        <h1>{article.title}</h1>
        <p style={{ fontSize: "1.15rem" }}>{article.dek}</p>
        <p className="muted">By <Link href="/authors/editorial-team/" style={{ color: "var(--cyan)" }}>Science / DNA Editorial Team</Link> · Updated {article.updated} · {article.minutes} min read · Difficulty: {article.difficulty}</p>
        <figure className="articlehero"><SciImg img={img(articleImage[article.slug] || "lab")} eager /><Credit img={img(articleImage[article.slug] || "lab")} /></figure>
        <div className="card"><h2 className="card-heading">Key takeaways</h2><ul>{article.takeaways.map((t) => <li key={t}>{t}</li>)}</ul></div>
        <details className="card toc-details" style={{ marginTop: 16 }}>
          <summary aria-label="Table of Contents, expand or collapse"><span>Table of Contents</span><span className="toc-arrow" aria-hidden="true"></span></summary>
          <nav aria-label="Table of Contents"><ol>
            {article.sections.map((s, i) => <li key={s.heading}><a href={`#s${i}`}>{s.heading}</a></li>)}
            {article.faqs && article.faqs.length > 0 && (<li><a href="#faqs">Frequently asked questions</a>
              <ul>{article.faqs.map((f, i) => <li key={f.q}><a href={`#faq-${i}`}>{f.q}</a></li>)}</ul></li>)}
            <li><a href="#references">References and official sources</a></li>
            {related.length > 0 && <li><a href="#related-reading">Related reading</a></li>}
          </ol></nav>
        </details>
        {article.sections.map((s, i) => (<section key={s.heading} id={`s${i}`}><h2>{s.heading}</h2>{s.body.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}{s.table && (<div className="table-wrap"><table><caption>{s.table.caption}</caption><thead><tr>{s.table.headers.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{s.table.rows.map((r) => <tr key={r[0]}>{r.map((c, j) => j === 0 ? <th key={c} scope="row">{c}</th> : <td key={c}>{c}</td>)}</tr>)}</tbody></table></div>)}</section>))}
        <div className="card" style={{ marginTop: 24 }}><h2 className="card-heading">Evidence quality</h2><p>{article.evidence}</p>
          <h3>Limitations and unknowns</h3><p>{article.limitations}</p></div>
        {article.faqs && article.faqs.length > 0 && (<>
          <Schema data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: article.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
          <h2 id="faqs">Frequently asked questions</h2>
          {article.faqs.map((f, i) => (<details key={f.q} id={`faq-${i}`} className="faq-details"><summary><span>{f.q}</span><span className="faq-icon" aria-hidden="true"></span></summary><p>{f.a}</p></details>))}
        </>)}
        <h2 id="references">References and official sources</h2>
        <ul>{article.references.map((r) => <li key={r.url}><a href={r.url} target="_blank" rel="noreferrer" style={{ color: "var(--cyan)" }}>{r.label}</a></li>)}</ul>
        <p className="muted">Educational content only. Not medical advice, diagnosis or a recommendation to take any test.</p>
        {related.length > 0 && (<><h2 id="related-reading">Related reading</h2><div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))" }}>
          {related.map((a) => <ImageCard key={a.slug} href={a.path} img={img(articleImage[a.slug] || "lab")} chips={[a.difficulty, `${a.minutes} min`]} title={a.title} desc={a.dek} />)}
        </div></>)}
      </article>
    </div>);
  }

  // Interactive lab index and tools
  if (path === "/interactive-lab/") {
    return (<div className="wrap"><Crumb items={[["Interactive Lab", path]]} />
      <h1>Interactive Science Lab</h1>
      <p style={{ maxWidth: "72ch" }}>Every tool below genuinely works in your browser: real data, real calculations, instant feedback. Nothing here collects genetic or health data.</p>
      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", paddingBottom: 30 }}>
        {tools.map((t) => <ImageCard key={t.slug} href={t.path} img={img(toolImage[t.slug] || "lab")} chips={["Working tool"]} title={t.name} desc={t.desc} />)}
      </div></div>);
  }
  const tool = tools.find((t) => t.path === path);
  if (tool) {
    return (<div className="wrap"><Crumb items={[["Interactive Lab", "/interactive-lab/"], [tool.name, path]]} />
      <h1>{tool.name}</h1><p style={{ maxWidth: "72ch" }}>{tool.desc}</p>
      <div style={{ paddingBottom: 30 }}>{toolComponents[tool.slug]()}</div>
      <h2>More tools</h2>
      <p>{tools.filter((t) => t.slug !== tool.slug).map((t) => <span key={t.slug}><Link href={t.path} style={{ color: "var(--cyan)" }}>{t.name}</Link>{" · "}</span>)}</p>
    </div>);
  }

  // Glossary index (PRD URL /glossary/)
  if (path === "/glossary/") {
    const sorted = [...glossary].sort((a, b) => a.term.localeCompare(b.term));
    const cats = Array.from(new Set(sorted.map((g) => g.category))).sort()
      .map((c) => [c, sorted.filter((g) => g.category === c).length] as const);
    const letters = Array.from(new Set(sorted.map((g) => g.term[0].toUpperCase()))).sort();
    return (<div className="wrap"><Crumb items={[["Explore", "/explore/"], ["Glossary", path]]} />
      <Schema data={{ "@context": "https://schema.org", "@graph": [
        { "@type": "CollectionPage", name: "Science Glossary", description: `Plain-language definitions of ${glossary.length} scientific terms.`, url: site.url + path, isPartOf: { "@type": "WebSite", name: site.name, url: site.url } },
        { "@type": "DefinedTermSet", name: "Science / DNA Glossary", url: site.url + path, hasDefinedTerm: sorted.map((g) => ({ "@type": "DefinedTerm", name: g.term, description: g.definition, url: `${site.url}/glossary/${g.slug}/` })) },
        { "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url + "/" },
          { "@type": "ListItem", position: 2, name: "Explore", item: site.url + "/explore/" },
          { "@type": "ListItem", position: 3, name: "Glossary", item: site.url + path },
        ] },
      ] }} />
      <p className="eyebrow">Reference · {glossary.length} terms · {cats.length} fields</p>
      <h1>Science Glossary</h1>
      <p style={{ fontSize: "1.12rem", maxWidth: "74ch" }}>Plain-language definitions for the words that science articles assume you already know. Every term below links to its own page with related concepts, so you can follow a chain from a single word, such as allele, up to the full picture of inheritance.</p>
      <div className="prose">
        <h2>How to use this glossary</h2>
        <p>Browse alphabetically from A to Z, filter by field, or search by term name and definition text. Definitions are written for general readers first, then made precise: each one states what the thing is, where it acts, and why it matters. Where a word is used differently in everyday speech, the scientific meaning is the one defined here.</p>
        <h2>What the fields cover</h2>
        <p>{cats.map(([c, n]) => `${c} (${n} terms)`).join(", ")}. DNA and genetics terms explain how inherited information is stored, copied and read. Cell and molecular biology terms cover the machinery that does that reading. Human body, life science, chemistry and physics terms support the wider platform, from antibodies to atoms.</p>
        <p>Definitions are educational summaries of established science, not medical advice. A definition of a genetic term cannot tell you anything about your own health, and this platform never collects genetic or health data. For personal questions, a qualified professional who knows your situation is the right source.</p>
      </div>
      <p>{letters.map((l) => <span key={l}><a href={`#letter-${l.toLowerCase()}`} style={{ color: "var(--cyan)", fontWeight: 700 }}>{l}</a>{" · "}</span>)}</p>
      <div style={{ paddingBottom: 10 }}><GlossarySearch /></div>
      <h2>Keep learning</h2>
      <p style={{ paddingBottom: 30 }}>Start with <Link href="/dna-genetics/dna-basics/what-is-dna/" style={{ color: "var(--cyan)" }}>What Is DNA?</Link>, test ideas in the <Link href="/interactive-lab/" style={{ color: "var(--cyan)" }}>Interactive Science Lab</Link>, or use <Link href="/search/" style={{ color: "var(--cyan)" }}>site search</Link> to find articles, scientists and research that use these terms.</p>
    </div>);
  }

  // Glossary term
  const term = glossary.find((g) => `/glossary/${g.slug}/` === path);
  if (term) {
    return (<div className="wrap"><Crumb items={[["Explore", "/explore/"], ["Glossary", "/glossary/"], [term.term, path]]} />
      <Schema data={{ "@context": "https://schema.org", "@type": "DefinedTerm", name: term.term, description: term.definition, url: site.url + path, inDefinedTermSet: site.url + "/glossary/" }} />
      <p className="eyebrow">{term.category}</p><h1>{term.term}</h1>
      <p style={{ fontSize: "1.15rem", maxWidth: "72ch" }}>{term.definition}</p>
      {term.related.length > 0 && <p>Related: {term.related.map((r) => { const g = glossary.find((x) => x.term.toLowerCase() === r.toLowerCase() || x.slug === r); return g ? <span key={r}><Link href={`/glossary/${g.slug}/`} style={{ color: "var(--cyan)" }}>{g.term}</Link>{" · "}</span> : <span key={r}>{r} · </span>; })}</p>}
      <p><Link className="btn-ghost" href="/glossary/">Browse all {glossary.length} glossary terms</Link></p>
    </div>);
  }

  // Scientist profile
  const sci = scientists.find((s) => `/scientists/${s.slug}/` === path);
  if (sci) {
    return (<div className="wrap"><Crumb items={[["Explore", "/explore/"], ["Scientists", "/explore/browse/scientists/"], [sci.name, path]]} />
      <Schema data={{ "@context": "https://schema.org", "@type": "Person", name: sci.name, description: sci.knownFor, jobTitle: sci.field }} />
      <p className="eyebrow">{sci.field} · {sci.years}</p><h1>{sci.name}</h1>
      <figure className="articlehero" style={{ maxWidth: 520 }}><SciImg img={img(scientistImage[sci.slug] || "lab")} eager /><Credit img={img(scientistImage[sci.slug] || "lab")} /></figure>
      <p style={{ fontSize: "1.15rem", maxWidth: "72ch" }}>{sci.knownFor}</p>
      <div className="prose">{sci.bio.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}</div>
      <h2>Key contributions</h2><ul>{sci.contributions.map((c) => <li key={c}>{c}</li>)}</ul>
      <p className="muted">Profile based on widely documented public record. No invented credentials, awards or quotes.</p>
      <h2>More scientists</h2>
      <p>{scientists.filter((s) => s.slug !== sci.slug).map((s) => <span key={s.slug}><Link href={`/scientists/${s.slug}/`} style={{ color: "var(--cyan)" }}>{s.name}</Link>{" · "}</span>)}</p>
    </div>);
  }

  // Research / discovery
  const res = research.find((r) => `/research/${r.slug}/` === path);
  if (res) {
    return (<div className="wrap"><Crumb items={[["Discoveries", "/discoveries/"], [res.title, path]]} />
      <p className="eyebrow">{res.field} · {res.type} · {res.date}</p><h1>{res.title}</h1>
      <figure className="articlehero"><SciImg img={img(researchImage[res.slug] || "lab")} eager /><Credit img={img(researchImage[res.slug] || "lab")} /></figure>
      <p style={{ fontSize: "1.15rem", maxWidth: "72ch" }}>{res.summary}</p>
      <div className="table-wrap"><table><caption>{res.title}: at a glance</caption><thead><tr><th scope="col">Detail</th><th scope="col">Record</th></tr></thead><tbody>
        <tr><th scope="row">Field</th><td>{res.field}</td></tr>
        <tr><th scope="row">Year</th><td>{res.date}</td></tr>
        <tr><th scope="row">Institution</th><td>{res.institution}</td></tr>
        <tr><th scope="row">Publication type</th><td>{res.type}</td></tr>
      </tbody></table></div>
      <details className="card toc-details" style={{ marginTop: 16 }}>
        <summary aria-label="Table of Contents, expand or collapse"><span>Table of Contents</span><span className="toc-arrow" aria-hidden="true"></span></summary>
        <nav aria-label="Table of Contents"><ol>
          <li><a href="#institution">Institution</a></li>
          <li><a href="#methodology">Methodology</a></li>
          <li><a href="#findings">Findings</a></li>
          <li><a href="#limitations">Limitations</a></li>
          <li><a href="#does-not-prove">What this does not prove</a></li>
          <li><a href="#how-to-read">How to read this result</a></li>
          <li><a href="#faqs">Frequently asked questions</a></li>
          <li><a href="#source">Source</a></li>
        </ol></nav>
      </details>
      <div className="prose">
        <h2 id="institution">Institution</h2><p>{res.institution}. Naming the institution matters because it tells you where the work was done, who funded and checked it, and where the original record can be found. A result from {res.date} also has to be read in its own time: methods, instruments and background knowledge have moved on since then, and later work may have refined or replaced parts of it.</p>
        <h2 id="methodology">Methodology</h2><p>{res.methodology}</p><p>Method is the part readers skip and scientists read first. It sets the limits of what the result can mean: a measurement can only support claims as precise as the instrument, the sample and the controls behind it. When you compare this work with newer studies in {res.field.toLowerCase()}, compare the methods before you compare the headlines.</p>
        <h2 id="findings">Findings</h2><p>{res.findings}</p>
        <h2 id="limitations">Limitations</h2><p>{res.limitations}</p>
        <h2 id="does-not-prove">What this does not prove</h2><p>{res.doesNotProve}</p>
        <h2 id="how-to-read">How to read this result</h2><p>Read this page in three passes. First, the summary: what was claimed, in one sentence. Second, the methodology and findings together: whether the method could actually produce that claim. Third, the limitations: what the authors and later reviewers say the work cannot support. That order protects you from the two common errors, believing a headline the method cannot carry, and dismissing solid work because a later headline oversold it.</p><p>Publication type is part of the evidence. This item is labelled {res.type.toLowerCase()}. Peer-reviewed work has passed independent expert checks before publication. An institutional report is an official record from the organisation involved. A historical landmark is included because later science built on it, not because every detail still stands. None of these labels guarantees truth, and none makes a result worthless. They tell you how much independent checking stood behind the claim when it entered the record.</p>
        <Schema data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
          { "@type": "Question", name: `What did ${res.title} find?`, acceptedAnswer: { "@type": "Answer", text: res.findings } },
          { "@type": "Question", name: "How was this research done?", acceptedAnswer: { "@type": "Answer", text: res.methodology } },
          { "@type": "Question", name: "What are the limitations of this result?", acceptedAnswer: { "@type": "Answer", text: res.limitations } },
          { "@type": "Question", name: "What does this result not prove?", acceptedAnswer: { "@type": "Answer", text: res.doesNotProve } },
        ] }} />
        <h2 id="faqs">Frequently asked questions</h2>
        <details className="faq-details" id="faq-0"><summary><span>What did {res.title} find?</span><span className="faq-icon" aria-hidden="true"></span></summary><p>{res.findings}</p></details>
        <details className="faq-details" id="faq-1"><summary><span>How was this research done?</span><span className="faq-icon" aria-hidden="true"></span></summary><p>{res.methodology}</p></details>
        <details className="faq-details" id="faq-2"><summary><span>What are the limitations of this result?</span><span className="faq-icon" aria-hidden="true"></span></summary><p>{res.limitations}</p></details>
        <details className="faq-details" id="faq-3"><summary><span>What does this result not prove?</span><span className="faq-icon" aria-hidden="true"></span></summary><p>{res.doesNotProve}</p></details>
        <h2 id="source">Source</h2><p><a href={res.sourceUrl} target="_blank" rel="noreferrer" style={{ color: "var(--cyan)" }}>Official source</a>. Publication type: {res.type}. A press release is not peer review; type is labelled on every research item. Checked against the official source for this page; if the source updates its record, the source wins.</p>
      </div></div>);
  }

  // Question
  const ques = questions.find((q) => `/questions/${q.slug}/` === path);
  if (ques) {
    return (<div className="wrap"><Crumb items={[["Explore", "/explore/"], ["Questions", "/explore/reference/questions/"], [ques.q, path]]} />
      <p className="eyebrow">{ques.topic}</p><h1>{ques.q}</h1>
      <p style={{ fontSize: "1.15rem", maxWidth: "72ch" }}>{ques.short}</p>
      <div className="prose">{ques.answer.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}</div>
      <p><Link className="btn-ghost" href="/interactive-lab/question-explorer/">More questions</Link></p>
    </div>);
  }

  // Author archive
  if (path === "/authors/editorial-team/") {
    return (<div className="wrap"><Crumb items={[["Explore", "/explore/"], ["Authors", "/explore/browse/authors/"], ["Editorial Team", path]]} />
      <h1>Science / DNA Editorial Team</h1>
      <p style={{ maxWidth: "72ch" }}>Articles are produced by the editorial team and checked against official and peer-reviewed sources. Named author profiles will replace this archive as the team page is finalised; no invented credentials are shown.</p>
      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(270px,1fr))", paddingBottom: 30 }}>
        {articles.map((a) => <ImageCard key={a.slug} href={a.path} img={img(articleImage[a.slug] || "lab")} chips={[a.category, a.difficulty]} title={a.title} desc={a.dek} />)}
      </div></div>);
  }

  // Static pages
  const staticKey = slug.length === 1 ? slug[0] : "";
  const sp = staticPages[staticKey];
  if (sp) {
    return (<div className="wrap"><Crumb items={[[sp.title, path]]} />
      <h1>{sp.title}</h1>
      <div className="prose">{sp.body.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}</div>
      {staticKey === "newsletter" && <div style={{ maxWidth: 680, paddingBottom: 30 }}><NewsletterForm /></div>}
      {staticKey === "contact" && <div style={{ paddingBottom: 30 }}><ContactForm /></div>}
      {staticKey === "sitemap" && (
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", paddingBottom: 30 }}>
          {allRoutes().filter((r) => r.index).map((r) => <p key={r.path} style={{ margin: 0 }}><Link href={r.path}>{r.title}</Link><br /><span className="muted mono" style={{ fontSize: ".8rem" }}>{r.path}</span></p>)}
        </div>)}
    </div>);
  }

  // Section hub / group / subcategory
  const sec = sections.find((s) => s.slug === slug[0]);
  if (sec && slug.length === 1) {
    const secArticles = articles.filter((a) => a.path.startsWith(`/${sec.slug}/`));
    return (<div className="wrap"><Crumb items={[[sec.name, path]]} />
      <section className="hubhero"><SciImg img={img(sectionImage[sec.slug])} eager />
        <div className="hubhero-inner"><p className="eyebrow" style={{ color: sec.hue }}>{sec.name}</p><h1>{sec.name}</h1>
        <p style={{ fontSize: "1.12rem" }}>{sec.desc}</p>
        <Credit img={img(sectionImage[sec.slug])} /></div>
      </section>
      <div style={{ height: 26 }} />
      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))" }}>
        {sec.groups.map((g, i) => (<Reveal key={g.slug} delay={(i % 3) * 90}><ImageCard href={`/${sec.slug}/${g.slug}/`} img={hubImage(sec.slug, g.name)} chips={[sec.name]} title={g.name} desc={g.desc} /></Reveal>))}
      </div>
      {secArticles.length > 0 && (<section className="block"><h2>Guides in {sec.name}</h2>
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(270px,1fr))", paddingBottom: 30 }}>
          {secArticles.map((a) => <ImageCard key={a.slug} href={a.path} img={img(articleImage[a.slug] || "lab")} chips={[a.difficulty]} title={a.title} desc={a.dek} />)}
        </div></section>)}
      {sec.slug === "explore" && (<section className="block"><h2>Indexes</h2>
        <p><Link href="/interactive-lab/" style={{ color: "var(--cyan)" }}>Interactive Lab</Link> · <Link href="/search/" style={{ color: "var(--cyan)" }}>Search</Link> · <Link href="/sitemap/" style={{ color: "var(--cyan)" }}>Sitemap</Link></p></section>)}
    </div>);
  }
  const grp = sec?.groups.find((g) => g.slug === slug[1]);
  if (sec && grp && slug.length === 2) {
    const grpArticles = articles.filter((a) => a.path.startsWith(path));
    return (<div className="wrap"><Crumb items={[[sec.name, `/${sec.slug}/`], [grp.name, path]]} />
      <section className="hubhero"><SciImg img={hubImage(sec.slug, grp.name)} eager />
        <div className="hubhero-inner"><p className="eyebrow">{sec.name}</p><h1>{grp.name}</h1>
        <p style={{ fontSize: "1.12rem" }}>{grp.desc}</p><Credit img={hubImage(sec.slug, grp.name)} /></div>
      </section>
      <div style={{ height: 26 }} />
      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(270px,1fr))" }}>
        {grp.subs.map((sub, i) => (<Reveal key={sub.slug} delay={(i % 3) * 80}><ImageCard href={`${path}${sub.slug}/`} img={hubImage(sec.slug, sub.name)} chips={[grp.name]} title={sub.name} desc={sub.desc} /></Reveal>))}
      </div>
      {grpArticles.length > 0 && (<section className="block"><h2>Guides</h2>
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(270px,1fr))", paddingBottom: 30 }}>
          {grpArticles.map((a) => <ImageCard key={a.slug} href={a.path} img={img(articleImage[a.slug] || "lab")} chips={[a.difficulty]} title={a.title} desc={a.dek} />)}
        </div></section>)}
    </div>);
  }
  const sub = grp?.subs.find((x) => x.slug === slug[2]);
  if (sec && grp && sub && slug.length === 3) {
    const subArticles = articles.filter((a) => a.path.startsWith(path));
    const relatedTerms = glossary.filter((g) => g.category.toLowerCase().includes(grp.name.split(" ")[0].toLowerCase())).slice(0, 6);
    return (<div className="wrap"><Crumb items={[[sec.name, `/${sec.slug}/`], [grp.name, `/${sec.slug}/${grp.slug}/`], [sub.name, path]]} />
      <section className="hubhero"><SciImg img={hubImage(sec.slug, sub.name)} eager />
        <div className="hubhero-inner"><p className="eyebrow">{sec.name} · {grp.name}</p><h1>{sub.name}</h1>
        <p style={{ fontSize: "1.12rem" }}>{sub.desc}</p><Credit img={hubImage(sec.slug, sub.name)} /></div>
      </section>
      <div className="prose">
        <h2>What this topic covers</h2>
        <p>{sub.desc} This hub collects our guides, definitions and interactive tools for {sub.name.toLowerCase()} within {grp.name.toLowerCase()}, written for readers from beginner to advanced level. Established knowledge is separated from emerging research, and every guide states its evidence quality and limitations.</p>
        <h2>How to learn it well</h2>
        <p>Start with the beginner guides below, check unfamiliar words in the glossary, then use the interactive lab to test the ideas yourself. Where a claim matters, follow the official source links inside each article rather than trusting a summary, including ours.</p>
      </div>
      {subArticles.length > 0 ? (<><h2>Guides</h2><div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(270px,1fr))" }}>
        {subArticles.map((a) => <ImageCard key={a.slug} href={a.path} img={img(articleImage[a.slug] || "lab")} chips={[a.difficulty]} title={a.title} desc={a.dek} />)}
      </div></>) : (<div className="card"><h3>Guides in preparation</h3><p className="muted">Full guides for {sub.name} are in editorial preparation. This hub is kept out of search indexes until substantive guides are published, rather than padded with thin filler. Meanwhile, explore the parent topic and related tools.</p>
        <p><Link href={`/${sec.slug}/${grp.slug}/`} style={{ color: "var(--cyan)" }}>All {grp.name}</Link> · <Link href="/interactive-lab/" style={{ color: "var(--cyan)" }}>Interactive Lab</Link> · <Link href="/search/" style={{ color: "var(--cyan)" }}>Search</Link></p></div>)}
      {relatedTerms.length > 0 && <p style={{ paddingBottom: 30 }}>Key terms: {relatedTerms.map((g) => <span key={g.slug}><Link href={`/glossary/${g.slug}/`} style={{ color: "var(--cyan)" }}>{g.term}</Link>{" · "}</span>)}</p>}
      <h2>Related topics</h2>
      <p style={{ paddingBottom: 30 }}>{grp.subs.filter((x) => x.slug !== sub.slug).map((x) => <span key={x.slug}><Link href={`/${sec.slug}/${grp.slug}/${x.slug}/`} style={{ color: "var(--cyan)" }}>{x.name}</Link>{" · "}</span>)}</p>
    </div>);
  }

  notFound();
}
