import { useRef } from "react";
import { proof, toolkit } from "../data/content";
import { MOTION, ScrollTrigger, gsap, useGSAP } from "../lib/gsap";

// Stats sit in a column-reverse flex (dt must come first in the markup); justify-end keeps every number on the same top line.
// Splits "2,500+ pages" into { pre: "", num: 2500, dec: 0, post: "+ pages" } so it can count up.
function parse(v) {
  const m = v.match(/^(\D*?)(\d[\d,]*\.?\d*)(.*)$/);
  if (!m) return null;
  const raw = m[2].replace(/,/g, "");
  return { pre: m[1], num: parseFloat(raw), dec: raw.includes(".") ? raw.split(".")[1].length : 0, comma: m[2].includes(","), post: m[3] };
}
const fmt = (n, p) => {
  const s = n.toFixed(p.dec);
  return p.comma ? Number(s).toLocaleString("en-US", { minimumFractionDigits: p.dec }) : s;
};

const words = [...new Set(toolkit.flatMap((g) => g.items))];
const rowA = words.slice(0, Math.ceil(words.length / 2));
const rowB = words.slice(Math.ceil(words.length / 2));

function Row({ items, dir }) {
  return (
    <div className="overflow-hidden py-2">
      <div data-row={dir} className="flex w-max gap-3 will-change-transform">
        {[...items, ...items].map((w, i) => (
          <span
            key={i}
            aria-hidden={i >= items.length || undefined}
            className="whitespace-nowrap rounded-full border hairline bg-surface/70 px-4 py-1.5 font-display text-base font-medium text-muted sm:text-lg"
          >
            {w}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Glance() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        // Count the numbers up once, when the strip comes into view.
        gsap.utils.toArray("[data-count]").forEach((el) => {
          const p = parse(el.dataset.count);
          if (!p) return;
          const o = { n: 0 };
          gsap.to(o, {
            n: p.num, duration: 1.6, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
            onUpdate: () => { el.textContent = p.pre + fmt(o.n, p) + p.post; },
          });
        });
        gsap.from("[data-stat]", {
          y: 26, autoAlpha: 0, duration: 0.8, stagger: 0.08, ease: "power3.out",
          scrollTrigger: { trigger: "[data-stats]", start: "top 88%", once: true },
        });

        // Two marquee rows that run in opposite directions and speed up and lean with scroll velocity.
        const rows = gsap.utils.toArray("[data-row]");
        const loops = rows.map((row) =>
          row.dataset.row === "l"
            ? gsap.fromTo(row, { xPercent: 0 }, { xPercent: -50, duration: 45, ease: "none", repeat: -1 })
            : gsap.fromTo(row, { xPercent: -50 }, { xPercent: 0, duration: 45, ease: "none", repeat: -1 })
        );
        const skews = rows.map((row) => gsap.quickTo(row, "skewX", { duration: 0.5, ease: "power3" }));
        ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const v = self.getVelocity();
            const boost = 1 + Math.min(Math.abs(v) / 250, 6);
            loops.forEach((l) => gsap.to(l, { timeScale: boost, duration: 0.2, overwrite: true, onComplete: () => gsap.to(l, { timeScale: 1, duration: 1.2 }) }));
            skews.forEach((s) => s(gsap.utils.clamp(-8, 8, v / -300)));
            clearTimeout(self._t);
            self._t = setTimeout(() => skews.forEach((s) => s(0)), 120);
          },
          onToggle: (self) => loops.forEach((l) => (self.isActive ? l.play() : l.pause())),
        });
      });
    },
    { scope: root }
  );

  return (
    <section id="glance" ref={root} aria-label="At a glance" className="relative border-y hairline bg-surface/40 py-16 sm:py-20">
      <div className="container-x">
        <dl data-stats className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border hairline bg-[rgb(var(--line)/var(--line-alpha))] lg:grid-cols-4">
          {proof.map((p) => (
            <div key={p.label} data-stat className="flex flex-col-reverse justify-end gap-2 bg-bg p-5 sm:p-7">
              <dt className="text-xs leading-snug text-subtle sm:text-sm">{p.label}</dt>
              <dd data-count={p.value} className="whitespace-nowrap font-display text-3xl font-semibold tracking-tight tabular-nums text-fg sm:text-4xl lg:text-[2.1rem] xl:text-4xl">
                {p.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-12 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]" aria-hidden>
        <Row items={rowA} dir="l" />
        <Row items={rowB} dir="r" />
      </div>
    </section>
  );
}
