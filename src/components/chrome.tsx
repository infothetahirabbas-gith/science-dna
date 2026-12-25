"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { sections, site, tools } from "@/lib/site";
import { img, sectionImage } from "@/lib/images";

const featured: Record<string, { title: string; path: string; desc: string }> = {
  science: { title: "Peer Review, Explained", path: "/science/scientific-methods/peer-review/peer-review-explained/", desc: "How scientists check each other's work." },
  "dna-genetics": { title: "What Is DNA?", path: "/dna-genetics/dna-basics/what-is-dna/", desc: "The molecule behind inheritance, from first principles." },
  "human-body": { title: "The Immune System, Step by Step", path: "/human-body/anatomy/immune-system/immune-system-basics/", desc: "How the body recognises and fights infection." },
  discoveries: { title: "Research Explorer", path: "/interactive-lab/research-explorer/", desc: "Landmark studies with method, findings and limits." },
  technology: { title: "Artificial Intelligence Basics", path: "/technology/computing-ai/artificial-intelligence/artificial-intelligence-basics/", desc: "What AI does, and where it fails." },
  space: { title: "Exoplanets, Explained", path: "/space/exploration/exoplanets/exoplanets-explained/", desc: "Worlds around other stars and how we find them." },
  education: { title: "Science Quiz", path: "/interactive-lab/quiz/", desc: "Test understanding with explanations." },
  explore: { title: "Interactive Science Lab", path: "/interactive-lab/", desc: "DNA, cells, elements, brain, planets and more." },
};

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="brand" aria-label={`${site.name} home`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={light ? "/logo-mark-light.png" : "/logo-mark.png"} alt="Science / DNA DNA helix logo" width={42} height={42} />
      <span>Science <span style={{ color: "var(--cyan)" }}>/</span> DNA<small>DISCOVER EVERYTHING</small></span>
    </Link>
  );
}

// The glossary lives at the PRD URL /glossary/, not under Explore.
function subHref(section: string, group: string, sub: string) {
  if (section === "explore" && group === "reference" && sub === "glossary") return "/glossary/";
  return `/${section}/${group}/${sub}/`;
}

export function Header() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(null); setMobile(false); } };
    const onClick = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(null); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("click", onClick); };
  }, []);
  const active = sections.find((s) => s.slug === open);
  return (
    <header className="site" ref={ref}>
      <div className="wrap">
        <div className="navrow">
          <Logo />
          <nav className="main" aria-label="Main navigation">
            <Link href="/">Home</Link>
            {sections.map((s) => (
              <span key={s.slug} onMouseEnter={() => setOpen(s.slug)}>
                <button className="navbtn" aria-expanded={open === s.slug} aria-haspopup="true"
                  onClick={() => setOpen(open === s.slug ? null : s.slug)}>{s.name}</button>
              </span>
            ))}
            <Link href="/search/" className="iconbtn" aria-label="Search" title="Search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.8-3.8" /></svg>
            </Link>
            <Link href="/account/" className="iconbtn" aria-label="Account" title="Account">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 5-6 8-6s6.5 2 8 6" /></svg>
            </Link>
            <Link href="/newsletter/" className="btn" style={{ padding: "9px 16px", marginLeft: 6 }}>Newsletter</Link>
          </nav>
          <button className="burger" aria-label="Open menu" aria-expanded={mobile} onClick={() => setMobile(!mobile)}>{mobile ? "✕" : "☰"}</button>
        </div>
        {active && (
          <div className="mega" role="menu" onMouseLeave={() => setOpen(null)}>
            {active.groups.slice(0, 3).map((g) => (
              <div key={g.slug}>
                <h4><Link href={`/${active.slug}/${g.slug}/`} onClick={() => setOpen(null)}>{g.name}</Link></h4>
                {g.subs.slice(0, 6).map((sub) => (
                  <Link key={sub.slug} href={subHref(active.slug, g.slug, sub.slug)} onClick={() => setOpen(null)}>{sub.name}</Link>
                ))}
                <Link href={`/${active.slug}/${g.slug}/`} onClick={() => setOpen(null)} style={{ color: "var(--cyan)", fontWeight: 700 }}>View all {g.name}</Link>
              </div>
            ))}
            <div>
              <p className="eyebrow">Featured</p>
              <h4><Link href={featured[active.slug].path} onClick={() => setOpen(null)}>{featured[active.slug].title}</Link></h4>
              <p className="muted" style={{ fontSize: ".9rem" }}>{featured[active.slug].desc}</p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img(sectionImage[active.slug]).url} alt={img(sectionImage[active.slug]).alt} className="mega-feature-img" loading="lazy" referrerPolicy="no-referrer" />
              <p className="credit-line">{img(sectionImage[active.slug]).credit} · {img(sectionImage[active.slug]).license}</p>
              <p style={{ marginTop: 10 }}><Link href={`/${active.slug}/`} onClick={() => setOpen(null)} style={{ color: "var(--cyan)", fontWeight: 800 }}>Explore {active.name} →</Link></p>
            </div>
          </div>
        )}
        {mobile && (
          <div className="mobilemenu">
            <Link href="/" onClick={() => setMobile(false)} style={{ fontWeight: 800, paddingLeft: 0 }}>Home</Link>
            {sections.map((s) => (
              <details key={s.slug}>
                <summary>{s.name}</summary>
                <Link href={`/${s.slug}/`} onClick={() => setMobile(false)} style={{ color: "var(--cyan)", fontWeight: 700 }}>All {s.name}</Link>
                {s.groups.map((g) => (
                  <div key={g.slug}>
                    <Link className="grp" href={`/${s.slug}/${g.slug}/`} onClick={() => setMobile(false)}>{g.name}</Link>
                    {g.subs.map((sub) => (
                      <Link key={sub.slug} href={subHref(s.slug, g.slug, sub.slug)} onClick={() => setMobile(false)}>{sub.name}</Link>
                    ))}
                  </div>
                ))}
              </details>
            ))}
            <Link href="/search/" onClick={() => setMobile(false)}>Search</Link>
            <Link href="/account/" onClick={() => setMobile(false)}>Account</Link>
            <Link href="/newsletter/" onClick={() => setMobile(false)}>Newsletter</Link>
            <Link href="/interactive-lab/" onClick={() => setMobile(false)}>Interactive Lab</Link>
          </div>
        )}
      </div>
    </header>
  );
}

const footCols: { title: string; links: [string, string][] }[] = [
  { title: "Science", links: [["Biology", "/science/biology/"], ["Physics", "/science/physics/"], ["Chemistry", "/science/chemistry/"], ["Earth Science", "/science/earth-science/"], ["Mathematics", "/science/mathematics/"], ["Scientific Methods", "/science/scientific-methods/"]] },
  { title: "DNA & Human Biology", links: [["DNA Basics", "/dna-genetics/dna-basics/"], ["Genetics", "/dna-genetics/genetics/"], ["Genomics", "/dna-genetics/genomics/"], ["CRISPR & Editing", "/dna-genetics/genetic-engineering/"], ["Human Body", "/human-body/"], ["Brain & Neuroscience", "/human-body/brain-neuroscience/"]] },
  { title: "Discover & Explore", links: [["Discoveries", "/discoveries/"], ["Technology", "/technology/"], ["Space", "/space/"], ["Education", "/education/"], ["Scientists", "/explore/browse/scientists/"], ["Science Timeline", "/interactive-lab/science-timeline/"]] },
  { title: "Resources", links: [["Interactive Lab", "/interactive-lab/"], ["Glossary", "/glossary/"], ["Periodic Table", "/interactive-lab/periodic-table/"], ["Quizzes", "/interactive-lab/quiz/"], ["Search", "/search/"], ["Newsletter", "/newsletter/"]] },
  { title: "Legal & Support", links: [["About", "/about/"], ["Editorial Standards", "/editorial-standards/"], ["Scientific Review", "/scientific-review/"], ["Corrections", "/corrections/"], ["Privacy", "/privacy/"], ["Terms", "/terms/"], ["Disclaimer", "/disclaimer/"], ["Accessibility", "/accessibility/"], ["Contact", "/contact/"]] },
];

export function Footer() {
  return (
    <footer className="site">
      <div className="wrap">
        <div className="footgrid">
          <div>
            <Logo />
            <p className="muted" style={{ maxWidth: "34ch" }}>An independent science, genetics and discovery publication. Education only: not medical advice, not a testing service, not an official institution.</p>
            <p className="chip">Established knowledge, emerging research and speculation are labelled separately.</p>
          </div>
          {footCols.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h4>{c.title}</h4>
              {c.links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
            </nav>
          ))}
        </div>
        <div style={{ borderTop: "1px solid var(--line)", padding: "18px 0 26px", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
          <span className="muted">© {new Date().getFullYear()} {site.name}. Independent educational publication.</span>
          <span><Link href="/sitemap/">Sitemap</Link>{"  ·  "}<Link href="/cookie/">Cookies</Link>{"  ·  "}<Link href="/rss.xml">RSS</Link></span>
        </div>
      </div>
    </footer>
  );
}

export function Helix({ size = 340 }: { size?: number }) {
  const rungs = Array.from({ length: 15 }, (_, i) => i);
  const pt = (i: number, flip: boolean) => {
    const t = i / 14, y = 20 + t * 360, x = 150 + Math.sin(t * Math.PI * 3.4) * 86 * (flip ? -1 : 1);
    return [x, y] as const;
  };
  const path = (flip: boolean) => rungs.map((i) => { const [x, y] = pt(i, flip); return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`; }).join(" ");
  return (
    <svg viewBox="0 0 300 400" width={size} height={size * 1.33} role="img" aria-label="Animated DNA double helix illustration" style={{ maxWidth: "100%", height: "auto" }}>
      <g className="helix-spin" style={{ transformOrigin: "150px 200px" }}>
        {rungs.map((i) => { const [x1, y1] = pt(i, false); const [x2, y2] = pt(i, true); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#64748b" strokeWidth="2" opacity="0.65" />; })}
        <path d={path(false)} fill="none" stroke="#22d3ee" strokeWidth="5" strokeLinecap="round" />
        <path d={path(true)} fill="none" stroke="#34d399" strokeWidth="5" strokeLinecap="round" />
        {rungs.map((i) => { const [x1, y1] = pt(i, false); const [x2, y2] = pt(i, true); return (<g key={`c${i}`}><circle cx={x1} cy={y1} r="7" fill="#22d3ee" /><circle cx={x2} cy={y2} r="7" fill="#34d399" /></g>); })}
      </g>
      <text x="18" y="60" fill="#a7bdd6" fontSize="13" className="mono">A-T</text>
      <text x="252" y="150" fill="#a7bdd6" fontSize="13" className="mono">G-C</text>
      <text x="18" y="320" fill="#a7bdd6" fontSize="13" className="mono">gene</text>
      <text x="238" y="360" fill="#a7bdd6" fontSize="13" className="mono">genome</text>
    </svg>
  );
}

export { tools };
