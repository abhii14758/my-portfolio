import { useRef } from "react";
import { caseStudies, toolkit } from "../data/content";
import { MOTION, gsap, useGSAP } from "../lib/gsap";
import { Section, SectionHeader } from "./ui";

const names = Object.fromEntries(caseStudies.map((c) => [c.id, c.short]));

export default function Toolkit() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        // Each row loads like a token stream: an accent bar fills, the group name slides in,
        // then its tools arrive one after another.
        gsap.utils.toArray("[data-tk-row]").forEach((row) => {
          gsap.timeline({ scrollTrigger: { trigger: row, start: "top 88%", once: true }, defaults: { ease: "power3.out" } })
            .from(row.querySelector("[data-tk-bar]"), { scaleY: 0, duration: 0.5 })
            .from(row.querySelector("[data-tk-name]"), { x: -16, autoAlpha: 0, duration: 0.5 }, 0.05)
            .from(row.querySelectorAll("[data-tk-chip]"), {
              y: 10, scale: 0.8, autoAlpha: 0, duration: 0.35, stagger: 0.035, ease: "back.out(2)",
            }, 0.15)
            .from(row.querySelectorAll("[data-tk-link]"), { x: 10, autoAlpha: 0, duration: 0.4, stagger: 0.06 }, "-=0.2");
        });
      });
    },
    { scope: root }
  );

  return (
    <div ref={root}>
      <Section id="toolkit">
        <SectionHeader
          eyebrow="Toolkit"
          title="Tools I've used on real work."
          intro="Each group links to the work where I used it."
        />
        <div className="divide-y overflow-hidden rounded-2xl border hairline [&>*]:hairline">
          {toolkit.map((t) => (
            <div
              key={t.group}
              data-tk-row
              className="group relative grid gap-4 bg-surface/50 p-5 transition-colors hover:bg-elevated/50 sm:p-6 md:grid-cols-[14rem_1fr_auto] md:items-center"
            >
              <span
                data-tk-bar
                className="absolute inset-y-0 left-0 w-0.5 origin-top bg-gradient-to-b from-accent to-accent3 opacity-60 transition-opacity group-hover:opacity-100"
                aria-hidden
              />
              <h3 data-tk-name className="font-display font-semibold">{t.group}</h3>
              <ul className="flex flex-wrap gap-2">
                {t.items.map((s) => (
                  <li key={s} data-tk-chip className="chip transition-colors group-hover:border-accent/25">{s}</li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-x-3 gap-y-1 md:justify-end">
                {t.usedIn.map((id) => (
                  <a key={id} href={`#${id}`} data-tk-link className="whitespace-nowrap font-mono text-[11px] text-accent underline-offset-4 hover:underline">
                    → {names[id]}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
