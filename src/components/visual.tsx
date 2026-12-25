"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Img } from "@/lib/images";

export function SciImg({ img, className, eager = false }: { img: Img; className?: string; eager?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={img.url} alt={img.alt} className={className} loading={eager ? "eager" : "lazy"}
      {...(eager ? { fetchPriority: "high" as const } : {})} decoding="async" referrerPolicy="no-referrer" />
  );
}

export function Credit({ img }: { img: Img }) {
  return (
    <figcaption className="credit">
      {img.caption} <span>Image: {img.credit} ({img.license}) via </span>
      <a href={img.source} target="_blank" rel="noreferrer">Wikimedia Commons</a>
    </figcaption>
  );
}

export function ImageCard({ href, img, chips, title, desc, big = false, eager = false }: {
  href: string; img: Img; chips?: string[]; title: string; desc?: string; big?: boolean; eager?: boolean;
}) {
  return (
    <article className={`imgcard${big ? " imgcard-big" : ""}`}>
      <Link href={href} className="imgcard-media" aria-label={title}>
        <SciImg img={img} eager={eager} />
        <span className="imgcard-shade" aria-hidden="true" />
        {chips && <span className="imgcard-chips">{chips.map((c) => <span key={c} className="chip chip-solid">{c}</span>)}</span>}
      </Link>
      <div className="imgcard-body">
        <h3 style={big ? { fontSize: "1.55rem" } : undefined}><Link href={href}>{title}</Link></h3>
        {desc && <p className="muted">{desc}</p>}
        <p className="credit-line">{img.credit} · {img.license}</p>
      </div>
    </article>
  );
}

export function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setOn(true); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }), { threshold: 0.08 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal${on ? " reveal-on" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

export function Counter({ value, label }: { value: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(value); return; }
    let raf = 0;
    const io = new IntersectionObserver((es) => {
      if (!es[0].isIntersecting) return; io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => { const p = Math.min(1, (t - t0) / 1400); setN(Math.round(value * (1 - Math.pow(1 - p, 3)))); if (p < 1) raf = requestAnimationFrame(tick); };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el); return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return <div ref={ref} className="counter"><b>{n.toLocaleString()}</b><span>{label}</span></div>;
}

export function HelixCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const ctx = cv.getContext("2d"); if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0; let t = 0;
    const draw = () => {
      const w = cv.width, h = cv.height; ctx.clearRect(0, 0, w, h);
      const cx = w / 2, amp = w * 0.30, rows = 26;
      for (let i = 0; i < rows; i++) {
        const y = (i / (rows - 1)) * (h - 40) + 20;
        const ph = t + i * 0.42;
        const x1 = cx + Math.sin(ph) * amp, x2 = cx + Math.sin(ph + Math.PI) * amp;
        const d1 = (Math.cos(ph) + 1) / 2, d2 = (Math.cos(ph + Math.PI) + 1) / 2;
        ctx.strokeStyle = `rgba(34,211,238,${0.16 + d1 * 0.3})`; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(x2, y); ctx.stroke();
        const dot = (x: number, d: number, col: string) => {
          ctx.beginPath(); ctx.arc(x, y, 3 + d * 6, 0, Math.PI * 2);
          ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 12 * d; ctx.fill(); ctx.shadowBlur = 0;
        };
        dot(x1, d1, "#22d3ee"); dot(x2, d2, "#a78bfa");
      }
      // molecular particles
      for (let i = 0; i < 34; i++) {
        const px = ((i * 97 + t * 14) % w), py = (i * 61) % h + Math.sin(t * 2 + i) * 8;
        ctx.beginPath(); ctx.arc(px, py, 1.6, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(147,220,255,.55)"; ctx.fill();
      }
      if (!reduced) { t += 0.016; raf = requestAnimationFrame(draw); }
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={ref} width={460} height={520} className="helix-canvas" aria-hidden="true" />;
}

export function Marquee({ items }: { items: [string, string][] }) {
  const row = [...items, ...items];
  return (
    <div className="marquee" aria-label="Explore topics">
      <div className="marquee-track">
        {row.map(([label, href], i) => <Link key={i} href={href} className="marquee-item">{label}</Link>)}
      </div>
    </div>
  );
}
