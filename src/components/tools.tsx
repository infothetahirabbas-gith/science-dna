"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { elements, elementSource } from "@/lib/elements";
import { glossary, quiz, research, timeline, questions } from "@/lib/content";

const btn = { padding: "8px 14px", borderRadius: 999, border: "1px solid var(--line)", background: "#0a1c3a", color: "var(--ink)" } as const;
const btnOn = { ...btn, background: "var(--cyan)", color: "#04101f", fontWeight: 800 } as const;

export function DnaExplorer() {
  const [rot, setRot] = useState(0); const [zoom, setZoom] = useState(1); const [sel, setSel] = useState("Adenine (A) pairs with Thymine (T).");
  const [seq, setSeq] = useState("ATGCGTAC");
  const pair: Record<string, string> = { A: "T", T: "A", G: "C", C: "G" };
  const comp = seq.toUpperCase().split("").map((b) => pair[b] || "?").join("");
  const bases: [string, string][] = [["Adenine (A)", "Adenine (A) pairs with Thymine (T) through two hydrogen bonds."], ["Thymine (T)", "Thymine (T) pairs with Adenine (A). In RNA, uracil takes thymine's place."], ["Guanine (G)", "Guanine (G) pairs with Cytosine (C) through three hydrogen bonds."], ["Cytosine (C)", "Cytosine (C) pairs with Guanine (G)."], ["Backbone", "The sugar-phosphate backbone forms the two outer rails of the helix."], ["Gene", "A gene is a DNA segment whose instructions are used to make a functional product, usually a protein."]];
  return (<div>
    <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))" }}>
      <div className="card" style={{ textAlign: "center", overflow: "hidden" }}>
        <div style={{ transform: `rotate(${rot}deg) scale(${zoom})`, transition: "transform .4s" }}>
          <svg viewBox="0 0 200 300" width="220" role="img" aria-label="DNA double helix diagram">
            {Array.from({ length: 12 }, (_, i) => { const t = i / 11, y = 15 + t * 270, x1 = 100 + Math.sin(t * Math.PI * 3) * 55, x2 = 100 - Math.sin(t * Math.PI * 3) * 55; return (<g key={i}><line x1={x1} y1={y} x2={x2} y2={y} stroke="#64748b" strokeWidth="2" /><circle cx={x1} cy={y} r="8" fill="#22d3ee" /><circle cx={x2} cy={y} r="8" fill="#34d399" /></g>); })}
          </svg>
        </div>
        <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
          <button style={btn} onClick={() => setRot(rot - 30)}>Rotate left</button>
          <button style={btn} onClick={() => setRot(rot + 30)}>Rotate right</button>
          <button style={btn} onClick={() => setZoom(Math.min(1.6, zoom + 0.2))}>Zoom in</button>
          <button style={btn} onClick={() => setZoom(Math.max(0.6, zoom - 0.2))}>Zoom out</button>
        </div>
      </div>
      <div>
        <h3>Click a label</h3>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{bases.map(([n, d]) => <button key={n} style={sel === d ? btnOn : btn} onClick={() => setSel(d)}>{n}</button>)}</div>
        <p className="card" style={{ marginTop: 14 }}>{sel}</p>
        <h3>Base-pairing lab</h3>
        <p className="muted">Type a DNA sequence using A, T, G, C. The complementary strand is calculated instantly.</p>
        <input aria-label="DNA sequence" value={seq} onChange={(e) => setSeq(e.target.value.replace(/[^ATGCatgc]/g, "").slice(0, 40))} className="mono" style={{ width: "100%", letterSpacing: 3 }} />
        <p className="mono" style={{ letterSpacing: 3 }}>5' {seq.toUpperCase() || "..."} 3'<br />3' {comp || "..."} 5'</p>
      </div>
    </div>
  </div>);
}

const organelles: Record<string, [string, string][]> = {
  Animal: [["Nucleus", "Stores DNA and controls gene expression."], ["Mitochondrion", "Produces most of the cell's ATP energy."], ["Ribosome", "Builds proteins from messenger RNA instructions."], ["Cell membrane", "Controls what enters and leaves the cell."], ["Golgi apparatus", "Modifies, packages and ships proteins."], ["Lysosome", "Digests waste and worn-out cell parts."], ["Cytoplasm", "The gel-like interior where much chemistry happens."]],
  Plant: [["Nucleus", "Stores DNA and controls gene expression."], ["Chloroplast", "Captures sunlight for photosynthesis."], ["Cell wall", "Rigid cellulose layer giving shape and protection."], ["Large vacuole", "Stores water and maintains pressure inside the cell."], ["Mitochondrion", "Produces ATP from respiration."], ["Ribosome", "Builds proteins from messenger RNA."]],
};
export function CellExplorer() {
  const [kind, setKind] = useState<"Animal" | "Plant">("Animal"); const [sel, setSel] = useState(organelles.Animal[0]);
  return (<div>
    <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>{(["Animal", "Plant"] as const).map((k) => <button key={k} style={kind === k ? btnOn : btn} onClick={() => { setKind(k); setSel(organelles[k][0]); }}>{k} cell</button>)}</div>
    <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))" }}>
      <div className="card" style={{ textAlign: "center" }}>
        <svg viewBox="0 0 300 240" width="100%" role="img" aria-label={`${kind} cell diagram`}>
          <ellipse cx="150" cy="120" rx="135" ry="100" fill="rgba(52,211,153,.08)" stroke="#34d399" strokeWidth="3" />
          {kind === "Plant" && <rect x="12" y="14" width="276" height="212" rx="26" fill="none" stroke="#a78bfa" strokeWidth="5" />}
          <circle cx="140" cy="115" r="42" fill="rgba(167,139,250,.25)" stroke="#a78bfa" strokeWidth="3" />
          <ellipse cx="225" cy="70" rx="30" ry="16" fill="rgba(251,191,36,.3)" stroke="#fbbf24" />
          <ellipse cx="70" cy="180" rx="28" ry="15" fill="rgba(251,191,36,.3)" stroke="#fbbf24" />
          {kind === "Plant" && <ellipse cx="215" cy="165" rx="34" ry="18" fill="rgba(52,211,153,.35)" stroke="#34d399" />}
          <text x="112" y="120" fill="#e8f1fb" fontSize="13">Nucleus</text>
        </svg>
        <p className="muted">Original schematic diagram, not to scale.</p>
      </div>
      <div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{organelles[kind].map((o) => <button key={o[0]} style={sel[0] === o[0] ? btnOn : btn} onClick={() => setSel(o)}>{o[0]}</button>)}</div>
        <div className="card" style={{ marginTop: 14 }}><h3>{sel[0]}</h3><p>{sel[1]}</p></div>
      </div>
    </div>
  </div>);
}

const catColor: Record<string, string> = { "Alkali metal": "#f87171", "Alkaline earth metal": "#fb923c", "Transition metal": "#fbbf24", "Post-transition metal": "#a3e635", Metalloid: "#2dd4bf", Nonmetal: "#38bdf8", Halogen: "#818cf8", "Noble gas": "#c084fc", Lanthanide: "#f472b6", Actinide: "#e879f9" };
export function PeriodicTable() {
  const [q, setQ] = useState(""); const [cat, setCat] = useState("All"); const [sel, setSel] = useState(elements[5]);
  const cats = ["All", ...Array.from(new Set(elements.map((e) => e.category)))];
  const match = (e: typeof elements[number]) => (cat === "All" || e.category === cat) && (q === "" || e.name.toLowerCase().includes(q.toLowerCase()) || e.symbol.toLowerCase() === q.toLowerCase() || String(e.n) === q);
  const shown = elements.filter(match);
  return (<div>
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 14 }}>
      <input aria-label="Search elements" placeholder="Search name, symbol or atomic number" value={q} onChange={(e) => setQ(e.target.value)} style={{ flex: "1 1 240px" }} />
      <select aria-label="Filter by category" value={cat} onChange={(e) => setCat(e.target.value)}>{cats.map((c) => <option key={c}>{c}</option>)}</select>
      <span className="chip" style={{ alignSelf: "center" }}>{shown.length} of 118 elements</span>
    </div>
    <div className="elgrid" role="list" aria-label="Periodic table of elements">
      {elements.map((e) => (
        <button key={e.n} className="el" onClick={() => setSel(e)} aria-label={`${e.name}, atomic number ${e.n}`}
          style={{ gridColumn: e.group ?? undefined, gridRow: e.group ? e.period : e.period + 2, opacity: match(e) ? 1 : 0.18, borderColor: sel.n === e.n ? "#22d3ee" : undefined, background: `${catColor[e.category] || "#334155"}22` }}>
          <span>{e.n}</span><b style={{ color: catColor[e.category] }}>{e.symbol}</b><span>{e.name}</span>
        </button>
      ))}
    </div>
    <div className="card" style={{ marginTop: 18 }}>
      <h3>{sel.name} <span className="mono" style={{ color: catColor[sel.category] }}>({sel.symbol})</span></h3>
      <p>Atomic number <b>{sel.n}</b> · Atomic mass <b>{sel.mass}</b> · Category <b>{sel.category}</b> · Group <b>{sel.group ?? "f-block"}</b> · Period <b>{sel.period}</b> · State at room temperature <b>{sel.state}</b></p>
      <p className="muted">{elementSource}</p>
    </div>
  </div>);
}

const brain: [string, string][] = [["Frontal lobe", "Planning, decision-making, personality and voluntary movement."], ["Parietal lobe", "Touch, spatial awareness and integrating senses."], ["Temporal lobe", "Hearing, language comprehension and memory formation."], ["Occipital lobe", "Visual processing: shape, colour and motion."], ["Cerebellum", "Balance, coordination and fine motor control."], ["Brainstem", "Breathing, heart rate and basic life functions."], ["Hippocampus", "Forming new long-term memories."], ["Amygdala", "Emotion processing, especially fear and salience."]];
export function BrainExplorer() {
  const [sel, setSel] = useState(brain[0]);
  return (<div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))" }}>
    <div className="card" style={{ textAlign: "center" }}>
      <svg viewBox="0 0 300 220" width="100%" role="img" aria-label="Brain regions schematic">
        <path d="M60 150 C30 90 70 30 140 28 C220 26 262 80 248 140 C240 172 200 188 150 186 C100 184 72 178 60 150Z" fill="rgba(244,114,182,.14)" stroke="#f472b6" strokeWidth="3" />
        <path d="M150 30 C140 80 142 140 150 186" stroke="#f472b6" fill="none" opacity=".6" />
        <ellipse cx="225" cy="190" rx="42" ry="20" fill="rgba(167,139,250,.25)" stroke="#a78bfa" />
        <text x="70" y="90" fill="#e8f1fb" fontSize="13">Frontal</text><text x="180" y="80" fill="#e8f1fb" fontSize="13">Parietal</text>
        <text x="185" y="150" fill="#e8f1fb" fontSize="13">Occipital</text><text x="192" y="195" fill="#e8f1fb" fontSize="12">Cerebellum</text>
      </svg><p className="muted">Original schematic, simplified. Real functions are distributed across networks.</p>
    </div>
    <div><div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{brain.map((b) => <button key={b[0]} style={sel[0] === b[0] ? btnOn : btn} onClick={() => setSel(b)}>{b[0]}</button>)}</div>
      <div className="card" style={{ marginTop: 14 }}><h3>{sel[0]}</h3><p>{sel[1]}</p></div></div>
  </div>);
}

const planets: [string, string, string, number][] = [["Mercury", "Smallest planet, closest to the Sun, heavily cratered.", "No moons", 10], ["Venus", "Hottest planet, thick carbon dioxide atmosphere, rotates backwards.", "No moons", 16], ["Earth", "The only known world with liquid-water oceans and life.", "1 moon: the Moon", 17], ["Mars", "Cold desert world with the tallest volcano in the solar system.", "2 moons: Phobos, Deimos", 13], ["Jupiter", "Largest planet, a gas giant with a centuries-old storm, the Great Red Spot.", "95 recognised moons", 34], ["Saturn", "Gas giant famous for bright rings of ice and rock.", "146 recognised moons", 30], ["Uranus", "Ice giant tipped on its side, rolling around the Sun.", "28 recognised moons", 22], ["Neptune", "Most distant planet, deep blue, with the fastest winds measured.", "16 recognised moons", 21]];
export function SolarSystem() {
  const [sel, setSel] = useState(planets[2]);
  return (<div>
    <p className="chip">Not to scale: sizes and distances are compressed for display.</p>
    <div className="card" style={{ marginTop: 14, overflowX: "auto" }}>
      <svg viewBox="0 0 900 220" width="880" role="img" aria-label="Solar system diagram, not to scale">
        <circle cx="55" cy="110" r="42" fill="#fbbf24" /><text x="32" y="115" fill="#451a03" fontWeight="800">Sun</text>
        {planets.map((p, i) => { const x = 150 + i * 100; return (<g key={p[0]} onClick={() => setSel(p)} style={{ cursor: "pointer" }}><circle cx={x} cy="110" r={p[3]} fill={sel[0] === p[0] ? "#22d3ee" : "#38bdf8"} opacity=".9" /><text x={x - 24} y="185" fill="#e8f1fb" fontSize="13">{p[0]}</text></g>); })}
      </svg>
    </div>
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 14 }}>{planets.map((p) => <button key={p[0]} style={sel[0] === p[0] ? btnOn : btn} onClick={() => setSel(p)}>{p[0]}</button>)}</div>
    <div className="card" style={{ marginTop: 14 }}><h3>{sel[0]}</h3><p>{sel[1]}</p><p className="muted">{sel[2]}. Moon counts change as new moons are confirmed; treat as current recognised counts.</p></div>
  </div>);
}

export function TimelineTool() {
  const [disc, setDisc] = useState("All");
  const discs = ["All", ...Array.from(new Set(timeline.map((t) => t.discipline)))];
  const shown = timeline.filter((t) => disc === "All" || t.discipline === disc);
  return (<div>
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>{discs.map((d) => <button key={d} style={disc === d ? btnOn : btn} onClick={() => setDisc(d)}>{d}</button>)}</div>
    <div className="grid">{shown.map((t) => (<article key={t.year + t.title} className="card" style={{ display: "grid", gridTemplateColumns: "90px 1fr", gap: 16 }}>
      <b className="mono" style={{ color: "var(--cyan)", fontSize: "1.2rem" }}>{t.year}</b>
      <div><h3 style={{ marginTop: 0 }}>{t.title} <span className="chip">{t.discipline}</span></h3><p>{t.summary}</p><p className="muted">Source: {t.source}</p></div>
    </article>))}</div>
  </div>);
}

export function QuizTool() {
  const topics = ["All", ...Array.from(new Set(quiz.map((q) => q.topic)))];
  const [topic, setTopic] = useState("All"); const [diff, setDiff] = useState("All");
  const [i, setI] = useState(0); const [picked, setPicked] = useState<number | null>(null); const [score, setScore] = useState(0); const [done, setDone] = useState(false);
  const qs = useMemo(() => quiz.filter((q) => (topic === "All" || q.topic === topic) && (diff === "All" || q.difficulty === diff)), [topic, diff]);
  const reset = (t: string, d: string) => { setTopic(t); setDiff(d); setI(0); setPicked(null); setScore(0); setDone(false); };
  if (!qs.length) return <p className="card">No questions match that filter yet. Try another topic or difficulty.</p>;
  const q = qs[Math.min(i, qs.length - 1)];
  return (<div>
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 10 }}>{topics.map((t) => <button key={t} style={topic === t ? btnOn : btn} onClick={() => reset(t, diff)}>{t}</button>)}</div>
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>{["All", "Beginner", "Intermediate", "Advanced"].map((d) => <button key={d} style={diff === d ? btnOn : btn} onClick={() => reset(topic, d)}>{d}</button>)}</div>
    {done ? (<div className="card"><h3>Quiz complete</h3><p>You scored <b>{score} / {qs.length}</b>.</p><button style={btnOn} onClick={() => reset(topic, diff)}>Restart quiz</button></div>)
      : (<div className="card">
        <p className="muted">Question {i + 1} of {qs.length} · {q.topic} · {q.difficulty} · Score {score}</p>
        <h3>{q.q}</h3>
        <div className="grid" style={{ marginTop: 12 }}>{q.options.map((o, idx) => (
          <button key={o} disabled={picked !== null} onClick={() => { setPicked(idx); if (idx === q.answer) setScore(score + 1); }}
            style={{ ...btn, textAlign: "left", background: picked === null ? "#0a1c3a" : idx === q.answer ? "rgba(52,211,153,.35)" : idx === picked ? "rgba(248,113,113,.35)" : "#0a1c3a" }}>{o}</button>))}
        </div>
        {picked !== null && (<div style={{ marginTop: 14 }}><p>{picked === q.answer ? "Correct." : "Not quite."} {q.explanation}</p>
          <button style={btnOn} onClick={() => { if (i + 1 >= qs.length) setDone(true); else { setI(i + 1); setPicked(null); } }}>{i + 1 >= qs.length ? "See score" : "Next question"}</button></div>)}
      </div>)}
  </div>);
}

const units: Record<string, Record<string, number>> = {
  Length: { metre: 1, kilometre: 1000, centimetre: 0.01, millimetre: 0.001, mile: 1609.344, foot: 0.3048, inch: 0.0254 },
  Mass: { kilogram: 1, gram: 0.001, milligram: 0.000001, tonne: 1000, pound: 0.45359237, ounce: 0.028349523125 },
  Energy: { joule: 1, kilojoule: 1000, calorie: 4.184, kilocalorie: 4184, "kilowatt-hour": 3600000 },
  Data: { byte: 1, kilobyte: 1000, megabyte: 1000000, gigabyte: 1000000000, kibibyte: 1024, mebibyte: 1048576 },
};
export function UnitConverter() {
  const [kind, setKind] = useState("Length"); const [from, setFrom] = useState("kilometre"); const [to, setTo] = useState("mile"); const [val, setVal] = useState("10");
  const [temp, setTemp] = useState("100"); const [tempFrom, setTempFrom] = useState("Celsius");
  const opts = Object.keys(units[kind] || {});
  const result = kind === "Temperature" ? "" : (parseFloat(val || "0") * (units[kind][from] || 1) / (units[kind][to] || 1));
  const t = parseFloat(temp || "0");
  const c = tempFrom === "Celsius" ? t : tempFrom === "Fahrenheit" ? (t - 32) * 5 / 9 : t - 273.15;
  return (<div>
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>{[...Object.keys(units), "Temperature"].map((k) => <button key={k} style={kind === k ? btnOn : btn} onClick={() => { setKind(k); if (units[k]) { setFrom(Object.keys(units[k])[0]); setTo(Object.keys(units[k])[1]); } }}>{k}</button>)}</div>
    {kind === "Temperature" ? (<div className="card">
      <label>Value <input value={temp} onChange={(e) => setTemp(e.target.value)} inputMode="decimal" style={{ marginLeft: 8 }} /></label>
      <select aria-label="Temperature unit" value={tempFrom} onChange={(e) => setTempFrom(e.target.value)} style={{ marginLeft: 10 }}>{["Celsius", "Fahrenheit", "Kelvin"].map((u) => <option key={u}>{u}</option>)}</select>
      <p style={{ fontSize: "1.15rem" }}>{c.toFixed(2)} °C = {(c * 9 / 5 + 32).toFixed(2)} °F = {(c + 273.15).toFixed(2)} K</p>
    </div>) : (<div className="card" style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "end" }}>
      <label>Value<br /><input value={val} onChange={(e) => setVal(e.target.value)} inputMode="decimal" /></label>
      <label>From<br /><select value={from} onChange={(e) => setFrom(e.target.value)}>{opts.map((o) => <option key={o}>{o}</option>)}</select></label>
      <label>To<br /><select value={to} onChange={(e) => setTo(e.target.value)}>{opts.map((o) => <option key={o}>{o}</option>)}</select></label>
      <p style={{ fontSize: "1.2rem", margin: 0 }}>= <b>{Number(result).toPrecision(8).replace(/\.?0+$/, "")}</b> {to}</p>
    </div>)}
  </div>);
}

export function Punnett() {
  const [p1, setP1] = useState("Aa"); const [p2, setP2] = useState("Aa");
  const opts = ["AA", "Aa", "aa"];
  const cells = [p1[0], p1[1]].flatMap((a) => [p2[0], p2[1]].map((b) => [a, b].sort((x, y) => (x === x.toUpperCase() ? 0 : 1) - (y === y.toUpperCase() ? 0 : 1)).join("")));
  const count = (g: string) => cells.filter((c) => c === g).length;
  return (<div>
    <p className="muted">Single-gene cross with complete dominance. A is the dominant allele, a is recessive. This is a teaching model: real traits are usually influenced by many genes and environment.</p>
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap", margin: "14px 0" }}>
      <label>Parent 1 <select value={p1} onChange={(e) => setP1(e.target.value)}>{opts.map((o) => <option key={o}>{o}</option>)}</select></label>
      <label>Parent 2 <select value={p2} onChange={(e) => setP2(e.target.value)}>{opts.map((o) => <option key={o}>{o}</option>)}</select></label>
    </div>
    <table style={{ maxWidth: 420 }}><tbody>
      <tr><th></th><th>{p2[0]}</th><th>{p2[1]}</th></tr>
      <tr><th>{p1[0]}</th><td className="mono">{cells[0]}</td><td className="mono">{cells[1]}</td></tr>
      <tr><th>{p1[1]}</th><td className="mono">{cells[2]}</td><td className="mono">{cells[3]}</td></tr>
    </tbody></table>
    <p>Genotypes: AA {count("AA") * 25}% · Aa {count("Aa") * 25}% · aa {count("aa") * 25}%. Phenotype: dominant trait {(count("AA") + count("Aa")) * 25}%, recessive trait {count("aa") * 25}%.</p>
  </div>);
}

export function GlossarySearch() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [letter, setLetter] = useState("All");
  const sorted = [...glossary].sort((a, b) => a.term.localeCompare(b.term));
  const cats = ["All", ...Array.from(new Set(sorted.map((g) => g.category))).sort()];
  const letters = Array.from(new Set(sorted.map((g) => g.term[0].toUpperCase()))).sort();
  const shown = sorted.filter((g) =>
    (cat === "All" || g.category === cat) &&
    (letter === "All" || g.term[0].toUpperCase() === letter) &&
    (g.term.toLowerCase().includes(q.toLowerCase()) || g.definition.toLowerCase().includes(q.toLowerCase())));
  const groups = letters
    .map((l) => [l, shown.filter((g) => g.term[0].toUpperCase() === l)] as const)
    .filter(([, terms]) => terms.length > 0);
  return (<div>
    <input aria-label="Search glossary" placeholder={`Search ${glossary.length} terms by name or definition`} value={q} onChange={(e) => setQ(e.target.value)} style={{ width: "100%", marginBottom: 12 }} />
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 8 }} role="group" aria-label="Filter by field">
      {cats.map((c) => <button key={c} style={cat === c ? btnOn : btn} aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
    </div>
    <nav style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }} aria-label="Browse glossary by letter">
      <button style={letter === "All" ? btnOn : btn} aria-pressed={letter === "All"} onClick={() => setLetter("All")}>A to Z</button>
      {letters.map((l) => <button key={l} style={letter === l ? btnOn : btn} aria-pressed={letter === l} onClick={() => setLetter(letter === l ? "All" : l)}>{l}</button>)}
    </nav>
    <p className="muted" aria-live="polite">Showing {shown.length} of {glossary.length} terms{cat !== "All" ? ` in ${cat}` : ""}{letter !== "All" ? ` starting with ${letter}` : ""}.</p>
    {shown.length === 0 && <p className="card">No terms match this search and filter combination. Clear the search or choose All to see every term again.</p>}
    {groups.map(([l, terms]) => (
      <section key={l} id={`letter-${l.toLowerCase()}`} aria-label={`Terms starting with ${l}`}>
        <h2>{l}</h2>
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))" }}>
          {terms.map((g) => (<article key={g.slug} className="card"><h3><Link href={`/glossary/${g.slug}/`}>{g.term}</Link></h3><p className="muted">{g.definition}</p><span className="chip">{g.category}</span></article>))}
        </div>
      </section>
    ))}
  </div>);
}

export function ResearchExplorer() {
  const [field, setField] = useState("All"); const [type, setType] = useState("All");
  const fields = ["All", ...Array.from(new Set(research.map((r) => r.field)))];
  const types = ["All", ...Array.from(new Set(research.map((r) => r.type)))];
  const shown = research.filter((r) => (field === "All" || r.field === field) && (type === "All" || r.type === type));
  return (<div>
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>{fields.map((f) => <button key={f} style={field === f ? btnOn : btn} onClick={() => setField(f)}>{f}</button>)}</div>
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>{types.map((t) => <button key={t} style={type === t ? btnOn : btn} onClick={() => setType(t)}>{t}</button>)}</div>
    {shown.length === 0 && <p className="card">No research items match both filters.</p>}
    <div className="grid">{shown.map((r) => (<article key={r.slug} className="card">
      <span className="chip">{r.type}</span> <span className="chip">{r.field}</span> <span className="chip">{r.date}</span>
      <h3><Link href={`/research/${r.slug}/`}>{r.title}</Link></h3><p>{r.summary}</p>
      <p className="muted">{r.institution} · <a href={r.sourceUrl} target="_blank" rel="noreferrer" style={{ color: "var(--cyan)" }}>Official source</a></p>
    </article>))}</div>
  </div>);
}

export function MolecularLibrary() {
  const items: [string, string, string][] = [
    ["DNA double helix", "Two antiparallel strands, A-T and G-C base pairs.", "#22d3ee"],
    ["Messenger RNA", "A single-stranded copy of a gene's instructions.", "#34d399"],
    ["Protein fold", "Amino acid chains fold into functional 3D shapes.", "#a78bfa"],
    ["Cell membrane", "A phospholipid bilayer with embedded proteins.", "#f472b6"],
    ["Antibody", "Y-shaped protein that binds specific antigens.", "#fbbf24"],
    ["Chromosome", "DNA packaged with histone proteins for cell division.", "#38bdf8"],
  ];
  const [sel, setSel] = useState(items[0]);
  return (<div>
    <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))" }}>
      {items.map((it) => (<button key={it[0]} className="card" style={{ textAlign: "left", color: "var(--ink)", borderColor: sel[0] === it[0] ? it[2] : undefined }} onClick={() => setSel(it)}>
        <svg viewBox="0 0 120 70" width="100%" role="img" aria-label={`${it[0]} diagram`}>
          <path d="M10 55 C35 10 60 60 85 15" fill="none" stroke={it[2]} strokeWidth="4" strokeLinecap="round" />
          <path d="M10 15 C35 60 60 10 85 55" fill="none" stroke={it[2]} strokeWidth="4" opacity=".55" strokeLinecap="round" />
          <circle cx="102" cy="35" r="9" fill={it[2]} />
        </svg><h3>{it[0]}</h3><p className="muted">{it[1]}</p>
      </button>))}
    </div>
    <p className="muted" style={{ marginTop: 14 }}>Selected: <b>{sel[0]}</b>. All diagrams are original schematics drawn for this platform, not copied imagery.</p>
  </div>);
}

export function QuestionExplorer() {
  const [q, setQ] = useState("");
  const shown = questions.filter((x) => x.q.toLowerCase().includes(q.toLowerCase()));
  return (<div>
    <input aria-label="Search questions" placeholder="Search questions" value={q} onChange={(e) => setQ(e.target.value)} style={{ width: "100%", marginBottom: 16 }} />
    {shown.length === 0 && <p className="card">No questions match yet. Browse all questions below by clearing the search.</p>}
    <div className="grid">{shown.map((x) => (<article key={x.slug} className="card"><span className="chip">{x.topic}</span>
      <h3><Link href={`/questions/${x.slug}/`}>{x.q}</Link></h3><p className="muted">{x.short}</p></article>))}</div>
  </div>);
}

export function NewsletterForm() {
  const [msg, setMsg] = useState("");
  return (<form onSubmit={(e) => { e.preventDefault(); setMsg("Newsletter provider is not connected yet, so nothing was stored or sent. This honest state will change only when a real provider is connected."); }} style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
    <input type="email" required placeholder="Your email address" aria-label="Email address" style={{ flex: "1 1 260px" }} />
    <button className="btn" type="submit" style={{ border: 0 }}>Stay Curious</button>
    {msg && <p role="status" style={{ width: "100%" }}>{msg}</p>}
  </form>);
}

export function ContactForm() {
  const [msg, setMsg] = useState("");
  return (<form onSubmit={(e) => { e.preventDefault(); setMsg("Contact backend is not connected yet, so your message was not sent or stored. No fake success is shown here."); }} className="grid" style={{ maxWidth: 640 }}>
    <input required placeholder="Your name" aria-label="Your name" />
    <input required type="email" placeholder="Your email" aria-label="Your email" />
    <textarea required placeholder="Your message" aria-label="Your message" rows={5} />
    <button className="btn" type="submit" style={{ border: 0, justifySelf: "start" }}>Send message</button>
    {msg && <p role="status">{msg}</p>}
  </form>);
}
