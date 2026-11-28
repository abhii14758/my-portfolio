import { useRef } from "react";
import { signalPath } from "../data/content";
import { MOTION, ScrollTrigger, gsap, useGSAP } from "../lib/gsap";
import { SectionHeader } from "./ui";

// Node positions in a 520×560 box, joined by a smooth Catmull-Rom curve.
const P = [
  [70, 60], [360, 95], [150, 215], [410, 300], [120, 405], [380, 500],
];
function curve(pts) {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${p2[0]} ${p2[1]}`;
  }
  return d;
}
const D = curve(P);

export default function SignalPath() {
  const root = useRef(null);

  useGSAP(
    () => {
      const path = root.current.querySelector("[data-track]");
      const len = path.getTotalLength();
      // Where each node sits along the path, as a 0–1 fraction.
      const stops = P.map(([x, y]) => {
        let best = 0, bd = Infinity;
        for (let s = 0; s <= 200; s++) {
          const pt = path.getPointAtLength((s / 200) * len);
          const d = (pt.x - x) ** 2 + (pt.y - y) ** 2;
          if (d < bd) { bd = d; best = s / 200; }
        }
        return best;
      });
      const steps = gsap.utils.toArray("[data-step]");
      const nodes = gsap.utils.toArray("[data-node]");
      const counter = root.current.querySelector("[data-counter]");
      const packet = root.current.querySelector("[data-packet]");
      const fill = root.current.querySelector("[data-fill]");

      const setActive = (i) => {
        steps.forEach((s, j) => s.classList.toggle("on", j === i));
        nodes.forEach((n, j) => n.classList.toggle("lit", j <= i));
        if (counter) counter.textContent = `${String(i + 1).padStart(2, "0")} / ${String(P.length).padStart(2, "0")}`;
      };
      const place = (p) => {
        const pt = path.getPointAtLength(p * len);
        packet.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
        fill.style.strokeDashoffset = String(len * (1 - p));
        let i = 0;
        stops.forEach((s, j) => { if (p >= s - 0.02) i = j; });
        setActive(i);
      };
      fill.style.strokeDasharray = String(len);

      const mm = gsap.matchMedia();
      // Desktop with motion: pin the section and let scroll drive the signal along the path.
      mm.add(`${MOTION} and (min-width: 1024px)`, () => {
        root.current.classList.add("sp-pinned");
        const st = ScrollTrigger.create({
          trigger: root.current.querySelector("[data-stage]"),
          start: "top 12%",
          end: "+=" + window.innerHeight * 2.4,
          pin: true,
          scrub: 0.6,
          onUpdate: (self) => place(self.progress),
        });
        place(0);
        return () => { st.kill(); root.current?.classList.remove("sp-pinned"); };
      });
      // Smaller screens with motion: draw the path as the diagram scrolls through.
      mm.add(`${MOTION} and (max-width: 1023px)`, () => {
        const st = ScrollTrigger.create({
          trigger: root.current.querySelector("svg"),
          start: "top 80%",
          end: "bottom 40%",
          scrub: 0.6,
          onUpdate: (self) => place(self.progress),
        });
        place(0);
        return () => st.kill();
      });
      // Reduced motion: show the whole path at once.
      mm.add("(prefers-reduced-motion: reduce)", () => place(1));
    },
    { scope: root }
  );

  return (
    <section id="how" ref={root} className="relative py-16 sm:py-32">
      <div className="container-x">
        <SectionHeader
          eyebrow="How it fits together"
          title="From a 2,500-page report to a grounded answer."
          intro="The systems I work on, end to end. Scroll to follow a document through them; each stage links to the case study behind it."
        />

        <div data-stage className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <p data-counter className="font-mono text-sm text-accent2" aria-hidden>
              01 / 0{P.length}
            </p>
            <ol className="sp-steps mt-4 space-y-8 lg:space-y-0">
              {signalPath.map((s, i) => (
                <li key={s.title} data-step className="sp-step on">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-subtle">
                    <span className="text-accent">{String(i + 1).padStart(2, "0")}</span> · {s.tag}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">{s.title}</h3>
                  <p className="mt-3 max-w-md text-base leading-relaxed text-muted">{s.body}</p>
                  <a href={`#${s.caseId}`} className="mt-4 inline-flex text-sm font-medium text-accent hover:underline">
                    {s.link} →
                  </a>
                </li>
              ))}
            </ol>
          </div>

          <div className="card relative mx-auto w-full max-w-[560px] overflow-hidden">
            <div className="flex items-center justify-between border-b hairline px-5 py-3 font-mono text-[11px] text-subtle">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-accent2" aria-hidden /> signal path
              </span>
              <span>doc → answer</span>
            </div>
            <div className="grid-bg pointer-events-none absolute inset-0 top-10 opacity-70" aria-hidden />
            <svg viewBox="0 0 520 560" className="relative h-auto w-full px-2 py-4" role="img" aria-label="A document flows through ingest, parsing, indexing, retrieval, reranking and monitoring.">
              <defs>
                <linearGradient id="sp-grad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="rgb(var(--accent))" />
                  <stop offset="100%" stopColor="rgb(var(--accent3))" />
                </linearGradient>
                <radialGradient id="sp-glow">
                  <stop offset="0%" stopColor="rgb(var(--accent2))" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="rgb(var(--accent2))" stopOpacity="0" />
                </radialGradient>
              </defs>
              <path d={D} fill="none" stroke="rgb(var(--line) / 0.14)" strokeWidth="2" strokeDasharray="3 7" strokeLinecap="round" className="dash-flow" />
              <path data-track d={D} fill="none" stroke="none" />
              <path data-fill d={D} fill="none" stroke="url(#sp-grad)" strokeWidth="3" strokeLinecap="round" />
              {P.map(([x, y], i) => (
                <g key={i} data-node className="sp-node lit" transform={`translate(${x} ${y})`}>
                  <circle r="26" className="sp-halo" />
                  <circle r="17" className="sp-dot" />
                  <text textAnchor="middle" dy="4.5" className="sp-num">{String(i + 1).padStart(2, "0")}</text>
                  <text x={x > 260 ? -36 : 36} dy="-1" textAnchor={x > 260 ? "end" : "start"} className="sp-label">
                    {signalPath[i].short}
                  </text>
                  <text x={x > 260 ? -36 : 36} dy="15" textAnchor={x > 260 ? "end" : "start"} className="sp-tag">
                    {signalPath[i].tag.toLowerCase()}
                  </text>
                </g>
              ))}
              <g data-packet transform={`translate(${P[0][0]} ${P[0][1]})`}>
                <circle r="22" fill="url(#sp-glow)" />
                <rect x="-6" y="-7.5" width="12" height="15" rx="2" fill="rgb(var(--accent2))" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
