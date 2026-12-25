import Link from "next/link";
import { Helix } from "@/components/chrome";
import { NewsletterForm } from "@/components/tools";
import { sections, tools } from "@/lib/site";
import { articles, scientists, research, glossary } from "@/lib/content";

const byCat = (c: string, n = 3) => articles.filter((a) => a.category.toLowerCase().includes(c)).slice(0, n);
const pick = (slugs: string[]) => slugs.map((s) => articles.find((a) => a.slug === s)).filter(Boolean) as typeof articles;

function ArticleCard({ a, big = false }: { a: (typeof articles)[number]; big?: boolean }) {
  return (
    <article className="card">
      <span className="chip">{a.category}</span> <span className="chip">{a.difficulty}</span> <span className="chip">{a.minutes} min</span>
      <h3 style={big ? { fontSize: "1.6rem" } : undefined}><Link href={a.path}>{a.title}</Link></h3>
      <p className="muted">{a.dek}</p>
    </article>
  );
}

export default function Home() {
  const dna = pick(["what-is-dna", "crispr-explained", "human-genome-project", "epigenetics-explained"]);
  const body = pick(["immune-system-basics", "brain-and-neurons", "cell-structure"]);
  const explained = pick(["peer-review-explained", "mutations-explained", "inheritance-patterns"]);
  const tech = pick(["artificial-intelligence-basics", "genome-sequencing", "crispr-explained"]);
  const space = pick(["exoplanets-explained", "relativity-basics", "quantum-mechanics-basics"]);
  const how = pick(["dna-replication", "photosynthesis", "mitochondria"]);
  const guides = [...articles].sort((a, b) => a.minutes - b.minutes).slice(0, 6);
  return (
    <div className="wrap">
      {/* 1 Hero */}
      <section className="rise" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 30, alignItems: "center", padding: "56px 0 30px" }}>
        <div>
          <p className="eyebrow">Independent science publication</p>
          <h1>Explore the Science Behind Everything.</h1>
          <p style={{ fontSize: "1.15rem" }}>DNA and genetics, the human body, physics, chemistry, Earth, space and technology: explained with evidence, sources and honest limits.</p>
          <form action="/search/" method="get" style={{ display: "flex", gap: 10, flexWrap: "wrap", margin: "20px 0" }}>
            <input name="q" placeholder="Search DNA, CRISPR, black holes, cells..." aria-label="Search the platform" style={{ flex: "1 1 260px" }} />
            <button className="btn" type="submit" style={{ border: 0 }}>Search</button>
          </form>
          <p style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link className="btn" href="/dna-genetics/">Start with DNA &amp; Genetics</Link>
            <Link className="btn-ghost" href="/interactive-lab/">Open Interactive Lab</Link>
          </p>
          <p className="muted">Education only. Not medical advice, not a testing service, not an official institution.</p>
        </div>
        <div className="floaty" style={{ textAlign: "center" }}><Helix /></div>
      </section>

      {/* 2 Latest Discoveries */}
      <section className="block">
        <p className="eyebrow">Latest discoveries</p><h2>Landmark research, with limits stated</h2>
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(270px,1fr))" }}>
          {research.slice(0, 3).map((r) => (
            <article key={r.slug} className="card">
              <span className="chip">{r.type}</span> <span className="chip">{r.date}</span>
              <h3><Link href={`/research/${r.slug}/`}>{r.title}</Link></h3>
              <p className="muted">{r.summary}</p><p className="muted">{r.institution}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 3 Explore Categories */}
      <section className="block">
        <p className="eyebrow">Explore categories</p><h2>Nine doors into science</h2>
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(250px,1fr))" }}>
          {sections.map((s) => (
            <article key={s.slug} className="card" style={{ borderTop: `4px solid ${s.hue}` }}>
              <h3><Link href={`/${s.slug}/`}>{s.name}</Link></h3><p className="muted">{s.desc}</p>
              <p>{s.groups.slice(0, 3).map((g) => <span key={g.slug}><Link href={`/${s.slug}/${g.slug}/`} style={{ color: "var(--cyan)" }}>{g.name}</Link>{" · "}</span>)}</p>
            </article>
          ))}
          <article className="card" style={{ borderTop: "4px solid var(--cyan)" }}>
            <h3><Link href="/interactive-lab/">Interactive Lab</Link></h3>
            <p className="muted">{tools.length} working tools: DNA explorer, periodic table, cell and brain explorers, quiz, converters and more.</p>
          </article>
        </div>
      </section>

      {/* 4 DNA Spotlight, asymmetrical */}
      <section className="block">
        <p className="eyebrow">DNA &amp; genetics spotlight</p><h2>The molecule that writes life</h2>
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))" }}>
          {dna[0] && <ArticleCard a={dna[0]} big />}
          <div className="grid">{dna.slice(1).map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
        </div>
      </section>

      {/* 5 Human Body */}
      <section className="block">
        <p className="eyebrow">Human body</p><h2>Inside the machine you live in</h2>
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(270px,1fr))" }}>{body.map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
      </section>

      {/* 6 Science Explained */}
      <section className="block">
        <p className="eyebrow">Science explained</p><h2>How we know what we know</h2>
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(270px,1fr))" }}>{explained.map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
      </section>

      {/* 7 Breakthrough Research */}
      <section className="block">
        <p className="eyebrow">Breakthrough research</p><h2>Source and date on every claim</h2>
        <div className="grid">{research.slice(3, 6).map((r) => (
          <article key={r.slug} className="card" style={{ display: "grid", gridTemplateColumns: "110px 1fr", gap: 16 }}>
            <b className="mono" style={{ color: "var(--cyan)" }}>{r.date}</b>
            <div><h3 style={{ marginTop: 0 }}><Link href={`/research/${r.slug}/`}>{r.title}</Link></h3>
              <p className="muted">{r.summary}</p><p className="muted">Institution: {r.institution} · Type: {r.type}</p></div>
          </article>))}</div>
      </section>

      {/* 8 Science & Technology */}
      <section className="block">
        <p className="eyebrow">Science &amp; technology</p><h2>Tools changing what is possible</h2>
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(270px,1fr))" }}>{tech.map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
      </section>

      {/* 9 Space & Universe */}
      <section className="block">
        <p className="eyebrow">Space &amp; universe</p><h2>From exoplanets to relativity</h2>
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(270px,1fr))" }}>{space.map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
      </section>

      {/* 10 How Things Work */}
      <section className="block">
        <p className="eyebrow">How things work</p><h2>Mechanisms, step by step</h2>
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(270px,1fr))" }}>{how.map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
      </section>

      {/* 11 Interactive Lab */}
      <section className="block">
        <p className="eyebrow">Interactive science lab</p><h2>Do not just read. Experiment.</h2>
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))" }}>
          {tools.map((t) => (<article key={t.slug} className="card"><h3><Link href={t.path}>{t.name}</Link></h3><p className="muted">{t.desc}</p></article>))}
        </div>
      </section>

      {/* 12 Scientists */}
      <section className="block">
        <p className="eyebrow">Scientists &amp; innovators</p><h2>The people behind the discoveries</h2>
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))" }}>
          {scientists.slice(0, 8).map((s) => (<article key={s.slug} className="card"><span className="chip">{s.field}</span>
            <h3><Link href={`/scientists/${s.slug}/`}>{s.name}</Link></h3><p className="muted">{s.knownFor}</p></article>))}
        </div>
      </section>

      {/* 13 Popular Guides by difficulty */}
      <section className="block">
        <p className="eyebrow">Guides by difficulty</p><h2>Start where you are</h2>
        {(["Beginner", "Intermediate", "Advanced"] as const).map((d) => (
          <div key={d} style={{ marginBottom: 18 }}>
            <h3>{d}</h3>
            <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(270px,1fr))" }}>
              {articles.filter((a) => a.difficulty === d).slice(0, 3).map((a) => <ArticleCard key={a.slug} a={a} />)}
            </div>
          </div>
        ))}
      </section>

      {/* 14 Visual Science */}
      <section className="block">
        <p className="eyebrow">Visual science</p><h2>Diagrams drawn for this platform</h2>
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))" }}>
          <article className="card" style={{ textAlign: "center" }}><Helix size={170} /><h3><Link href="/interactive-lab/dna-explorer/">DNA Explorer</Link></h3></article>
          <article className="card"><h3><Link href="/interactive-lab/molecular-visual-library/">Molecular Visual Library</Link></h3><p className="muted">Original schematics of DNA, RNA, proteins, membranes, antibodies and chromosomes.</p>
            <h3><Link href="/interactive-lab/periodic-table/">Periodic Table</Link></h3><p className="muted">All 118 elements, searchable, with verified data from PubChem (NIH).</p></article>
          <article className="card"><h3>Glossary, visualised in words</h3><p>{glossary.slice(0, 6).map((g) => <span key={g.slug}><Link href={`/glossary/${g.slug}/`} style={{ color: "var(--cyan)" }}>{g.term}</Link>{" · "}</span>)}</p>
            <p className="muted">{glossary.length} defined terms and counting.</p><p><Link href="/glossary/" style={{ color: "var(--cyan)", fontWeight: 700 }}>Browse the glossary A to Z</Link></p></article>
        </div>
      </section>

      {/* 15 Trending, editorial selection labelled honestly */}
      <section className="block">
        <p className="eyebrow">Editorial selection</p><h2>Start with these guides</h2>
        <p className="muted">Chosen by editors for new readers. We do not fabricate popularity numbers.</p>
        <ol className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(270px,1fr))", listStyle: "none", padding: 0 }}>
          {guides.map((a, i) => (<li key={a.slug} className="card"><b className="mono" style={{ color: "var(--cyan)", fontSize: "1.4rem" }}>{i + 1}</b>
            <h3><Link href={a.path}>{a.title}</Link></h3><p className="muted">{a.difficulty} · {a.minutes} min read</p></li>))}
        </ol>
      </section>

      {/* 16 Newsletter */}
      <section className="block" style={{ paddingBottom: 40 }}>
        <div className="card" style={{ padding: 34 }}>
          <p className="eyebrow">Newsletter</p>
          <h2>Stay Curious. Discover More.</h2>
          <p className="muted">New discoveries, explainers and interactive tools, with sources. Provider not connected yet: signup shows its honest state and stores nothing.</p>
          <NewsletterForm />
        </div>
      </section>
      {/* 17 Footer is rendered by layout */}
    </div>
  );
}
