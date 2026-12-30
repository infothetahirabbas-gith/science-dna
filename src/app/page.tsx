import Link from "next/link";
import { NewsletterForm } from "@/components/tools";
import { Counter, Credit, HelixCanvas, ImageCard, Marquee, Reveal, SciImg } from "@/components/visual";
import { sections, tools } from "@/lib/site";
import { articles, scientists, research, glossary } from "@/lib/content";
import { IMAGES, articleImage, galleryKeys, img, researchImage, scientistImage, sectionImage, toolImage } from "@/lib/images";

const pick = (slugs: string[]) => slugs.map((s) => articles.find((a) => a.slug === s)).filter(Boolean) as typeof articles;
const aImg = (slug: string) => img(articleImage[slug] || "lab");

function ACard({ a, big = false }: { a: (typeof articles)[number]; big?: boolean }) {
  return <ImageCard href={a.path} img={aImg(a.slug)} chips={[a.category, a.difficulty, `${a.minutes} min`]} title={a.title} desc={a.dek} big={big} />;
}
function Head({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (<Reveal><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{sub && <p className="muted" style={{ maxWidth: "72ch" }}>{sub}</p>}</Reveal>);
}

export default function Home() {
  const dna = pick(["what-is-dna", "crispr-explained", "human-genome-project", "epigenetics-explained"]);
  const body = pick(["immune-system-basics", "brain-and-neurons", "cell-structure"]);
  const explained = pick(["peer-review-explained", "mutations-explained", "inheritance-patterns"]);
  const tech = pick(["artificial-intelligence-basics", "genome-sequencing", "crispr-explained"]);
  const space = pick(["exoplanets-explained", "relativity-basics", "quantum-mechanics-basics"]);
  const how = pick(["dna-replication", "photosynthesis", "mitochondria"]);
  const guides = [...articles].sort((a, b) => a.minutes - b.minutes).slice(0, 6);
  const latest = [...articles].sort((a, b) => b.updated.localeCompare(a.updated)).slice(0, 10);
  const hero = img("cells-fluorescence-microscopy");
  const marquee: [string, string][] = [
    ["DNA Basics", "/dna-genetics/dna-basics/"], ["CRISPR", "/dna-genetics/genetic-engineering/crispr/"],
    ["Human Genome", "/dna-genetics/genomics/human-genome/"], ["Black Holes", "/space/astronomy/black-holes/"],
    ["Quantum Physics", "/science/physics/quantum-physics/"], ["Brain and Neurons", "/human-body/brain-neuroscience/neurons/"],
    ["Periodic Table", "/interactive-lab/periodic-table/"], ["Exoplanets", "/space/exploration/exoplanets/"],
    ["Evolution", "/science/biology/evolution/"], ["Artificial Intelligence", "/technology/computing-ai/artificial-intelligence/"],
    ["Climate Science", "/science/earth-science/climatology/"], ["Science Quiz", "/interactive-lab/quiz/"],
  ];
  return (
    <div className="wrap">
      {/* 1 Hero */}
      <section className="hero">
        <SciImg img={hero} className="hero-bg" eager />
        <div className="hero-inner">
          <div>
            <p className="eyebrow">Independent science publication</p>
            <h1>Explore the Science Behind Everything.</h1>
            <p className="lede">DNA and genetics, the human body, physics, chemistry, Earth, space and technology: explained with evidence, sources and honest limits.</p>
            <form action="/search/" method="get" className="hero-cta" style={{ display: "flex", gap: 10, flexWrap: "wrap", margin: "22px 0" }}>
              <input name="q" placeholder="Search DNA, CRISPR, black holes, cells..." aria-label="Search the platform" style={{ flex: "1 1 260px", background: "rgba(6,17,38,.78)" }} />
              <button className="btn" type="submit" style={{ border: 0 }}>Search</button>
            </form>
            <p className="hero-cta" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link className="btn" href="/dna-genetics/">Start with DNA &amp; Genetics</Link>
              <Link className="btn-ghost" href="/interactive-lab/" style={{ background: "rgba(6,17,38,.6)" }}>Open Interactive Lab</Link>
            </p>
            <div className="counters">
              <Counter value={372} label="Pages" />
              <Counter value={articles.length} label="Guides" />
              <Counter value={tools.length} label="Working tools" />
              <Counter value={glossary.length} label="Glossary terms" />
            </div>
            <p className="credit" style={{ marginTop: 14 }}>Education only. Not medical advice, not a testing service, not an official institution. Hero image: {hero.credit} ({hero.license}) via <a href={hero.source} target="_blank" rel="noreferrer">Wikimedia Commons</a>.</p>
          </div>
          <div className="helix-wrap" aria-hidden="true">
            <HelixCanvas />
            <Link className="float-label" href="/dna-genetics/genetic-engineering/crispr/" style={{ top: "12%", left: "2%" }}>CRISPR</Link>
            <Link className="float-label" href="/dna-genetics/genomics/human-genome/" style={{ top: "34%", right: "0%", animationDelay: "1.2s" }}>Human Genome</Link>
            <Link className="float-label" href="/space/astronomy/black-holes/" style={{ bottom: "22%", left: "0%", animationDelay: "2s" }}>Black Holes</Link>
            <Link className="float-label" href="/interactive-lab/periodic-table/" style={{ bottom: "6%", right: "8%", animationDelay: ".6s" }}>118 Elements</Link>
          </div>
        </div>
      </section>

      <Marquee items={marquee} />

      {/* Latest articles: daily publishing */}
      <section className="block">
        <Head eyebrow="Latest articles" title="Fresh from the editorial desk" sub="New evidence-based guides published daily across every category, each with sources, limits and a credited thumbnail." />
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(270px,1fr))" }}>
          {latest.map((a, i) => <Reveal key={a.slug} delay={(i % 4) * 90}><ACard a={a} /></Reveal>)}
        </div>
      </section>

      {/* 2 Latest Discoveries */}
      <section className="block">
        <Head eyebrow="Latest discoveries" title="Landmark research, with limits stated" />
        <div className="bento">
          {research.slice(0, 3).map((r, i) => (
            <Reveal key={r.slug} delay={i * 120} className={i === 0 ? "span2" : ""}>
              <ImageCard href={`/research/${r.slug}/`} img={img(researchImage[r.slug] || "telescope")} chips={[r.type, r.date]} title={r.title} desc={`${r.summary} Institution: ${r.institution}.`} big={i === 0} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3 Explore Categories */}
      <section className="block">
        <Head eyebrow="Explore categories" title="Nine doors into science" />
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(270px,1fr))" }}>
          {sections.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 4) * 90}>
              <ImageCard href={`/${s.slug}/`} img={img(sectionImage[s.slug])} chips={[s.name]} title={s.name} desc={s.desc} />
            </Reveal>
          ))}
          <Reveal delay={90}>
            <ImageCard href="/interactive-lab/" img={img("protein-structure")} chips={["Interactive"]} title="Interactive Lab" desc={`${tools.length} working tools: DNA explorer, periodic table, cell and brain explorers, quiz, converters and more.`} />
          </Reveal>
        </div>
      </section>

      {/* 4 DNA Spotlight */}
      <section className="block">
        <Head eyebrow="DNA & genetics spotlight" title="The molecule that writes life" />
        <div className="bento">
          {dna[0] && <Reveal className="span2"><ACard a={dna[0]} big /></Reveal>}
          {dna.slice(1).map((a, i) => <Reveal key={a.slug} delay={i * 110}><ACard a={a} /></Reveal>)}
        </div>
      </section>

      {/* 5 Human Body */}
      <section className="block">
        <Head eyebrow="Human body" title="Inside the machine you live in" />
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))" }}>
          {body.map((a, i) => <Reveal key={a.slug} delay={i * 110}><ACard a={a} /></Reveal>)}
        </div>
      </section>

      {/* 6 Science Explained */}
      <section className="block">
        <Head eyebrow="Science explained" title="How we know what we know" />
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))" }}>
          {explained.map((a, i) => <Reveal key={a.slug} delay={i * 110}><ACard a={a} /></Reveal>)}
        </div>
      </section>

      {/* 7 Breakthrough Research */}
      <section className="block">
        <Head eyebrow="Breakthrough research" title="Source and date on every claim" />
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))" }}>
          {research.slice(3, 6).map((r, i) => (
            <Reveal key={r.slug} delay={i * 110}>
              <ImageCard href={`/research/${r.slug}/`} img={img(researchImage[r.slug] || "lab")} chips={[r.date, r.type]} title={r.title} desc={`${r.summary} Institution: ${r.institution}.`} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* 8 Science & Technology */}
      <section className="block">
        <Head eyebrow="Science & technology" title="Tools changing what is possible" />
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))" }}>
          {tech.map((a, i) => <Reveal key={a.slug} delay={i * 110}><ACard a={a} /></Reveal>)}
        </div>
      </section>

      {/* 9 Space & Universe */}
      <section className="block">
        <Head eyebrow="Space & universe" title="From exoplanets to relativity" />
        <div className="bento">
          <Reveal className="span2">
            <ImageCard href="/space/" img={img("galaxy")} chips={["Space"]} title="The Universe, Explored" desc="Galaxies, black holes, exoplanets and the missions that reveal them, with evidence labels on every claim." big />
          </Reveal>
          {space.map((a, i) => <Reveal key={a.slug} delay={i * 110}><ACard a={a} /></Reveal>)}
        </div>
      </section>

      {/* 10 How Things Work */}
      <section className="block">
        <Head eyebrow="How things work" title="Mechanisms, step by step" />
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))" }}>
          {how.map((a, i) => <Reveal key={a.slug} delay={i * 110}><ACard a={a} /></Reveal>)}
        </div>
      </section>

      {/* 11 Interactive Lab */}
      <section className="block">
        <Head eyebrow="Interactive science lab" title="Do not just read. Experiment." />
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))" }}>
          {tools.map((t, i) => (
            <Reveal key={t.slug} delay={(i % 4) * 80}>
              <ImageCard href={t.path} img={img(toolImage[t.slug] || "lab")} chips={["Working tool"]} title={t.name} desc={t.desc} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* 12 Scientists */}
      <section className="block">
        <Head eyebrow="Scientists & innovators" title="The people behind the discoveries" />
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(250px,1fr))" }}>
          {scientists.slice(0, 8).map((s, i) => (
            <Reveal key={s.slug} delay={(i % 4) * 80}>
              <article className="imgcard">
                <Link href={`/scientists/${s.slug}/`} className="imgcard-media portrait" aria-label={s.name}>
                  <SciImg img={img(scientistImage[s.slug] || "lab")} />
                  <span className="imgcard-shade" aria-hidden="true" />
                  <span className="imgcard-chips"><span className="chip chip-solid">{s.years}</span></span>
                </Link>
                <div className="imgcard-body">
                  <h3><Link href={`/scientists/${s.slug}/`}>{s.name}</Link></h3>
                  <p className="muted">{s.knownFor}</p>
                  <p className="credit-line">{img(scientistImage[s.slug] || "lab").credit} · {img(scientistImage[s.slug] || "lab").license}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 13 Guides by difficulty */}
      <section className="block">
        <Head eyebrow="Guides by difficulty" title="Start where you are" />
        {(["Beginner", "Intermediate", "Advanced"] as const).map((d) => (
          <div key={d} style={{ marginBottom: 22 }}>
            <h3>{d}</h3>
            <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))" }}>
              {articles.filter((a) => a.difficulty === d).slice(0, 3).map((a, i) => <Reveal key={a.slug} delay={i * 90}><ACard a={a} /></Reveal>)}
            </div>
          </div>
        ))}
      </section>

      {/* 14 Visual Science gallery */}
      <section className="block">
        <Head eyebrow="Visual science" title="The universe and the cell, in real images" sub="Real scientific imagery from NASA, NIH, USGS and Wikimedia Commons contributors, each credited with its licence." />
        <div className="gallery">
          {galleryKeys.map((k, i) => {
            const im = IMAGES[k]; if (!im) return null;
            return (
              <Reveal key={k} delay={(i % 4) * 80} className={i === 0 || i === 5 ? "tall" : ""}>
                <figure className={i === 0 || i === 5 ? "tall" : ""} style={{ height: "100%" }}>
                  <SciImg img={im} />
                  <figcaption><b>{im.caption.split(".")[0]}</b><Credit img={im} /></figcaption>
                </figure>
              </Reveal>
            );
          })}
        </div>
        <p style={{ marginTop: 16 }}>
          <Link href="/interactive-lab/molecular-visual-library/" style={{ color: "var(--cyan)", fontWeight: 700 }}>Molecular Visual Library</Link>{" · "}
          <Link href="/glossary/" style={{ color: "var(--cyan)", fontWeight: 700 }}>Glossary A to Z ({glossary.length} terms)</Link>
        </p>
      </section>

      {/* 15 Editorial selection */}
      <section className="block">
        <Head eyebrow="Editorial selection" title="Start with these guides" sub="Chosen by editors for new readers. We do not fabricate popularity numbers." />
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))" }}>
          {guides.map((a, i) => (
            <Reveal key={a.slug} delay={(i % 3) * 90}>
              <ImageCard href={a.path} img={aImg(a.slug)} chips={[`#${i + 1}`, a.difficulty, `${a.minutes} min`]} title={a.title} desc={a.dek} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* 16 Newsletter */}
      <section className="block" style={{ paddingBottom: 40 }}>
        <Reveal>
          <div className="newsletter-bg">
            <SciImg img={img("nebula")} />
            <div style={{ padding: 38, maxWidth: 720 }}>
              <p className="eyebrow">Newsletter</p>
              <h2>Stay Curious. Discover More.</h2>
              <p>New discoveries, explainers and interactive tools, with sources. Provider not connected yet: signup shows its honest state and stores nothing.</p>
              <NewsletterForm />
              <Credit img={img("nebula")} />
            </div>
          </div>
        </Reveal>
      </section>
      {/* 17 Footer is rendered by layout */}
    </div>
  );
}
