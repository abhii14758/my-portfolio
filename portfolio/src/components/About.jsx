import { useRef } from "react";
import { profile, timeline } from "../data/content";
import { MOTION, gsap, useGSAP } from "../lib/gsap";
import { Reveal, Section, SectionHeader } from "./ui";

export default function About() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        // The timeline's rail draws itself as you scroll, and each entry lights up when the rail reaches it.
        gsap.fromTo("[data-rail]", { scaleY: 0 }, {
          scaleY: 1, ease: "none",
          scrollTrigger: { trigger: "[data-tl]", start: "top 75%", end: "bottom 60%", scrub: 0.5 },
        });
        gsap.utils.toArray("[data-entry]").forEach((el) => {
          gsap.from(el, {
            x: -18, autoAlpha: 0, duration: 0.7, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 78%", once: true },
          });
        });
      });
    },
    { scope: root }
  );

  return (
    <div ref={root}>
      <Section id="about" className="bg-surface/40">
        <SectionHeader eyebrow="Journey" title="How I got here." />
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
            {profile.bio.map((p, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <p className={i === 0 ? "text-fg" : ""}>{p}</p>
              </Reveal>
            ))}
          </div>

          <ol data-tl className="relative space-y-8 pl-8">
            <span className="absolute left-[5px] top-2 bottom-2 w-px bg-[rgb(var(--line)/0.12)]" aria-hidden />
            <span data-rail className="absolute left-[5px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-accent to-accent3" aria-hidden />
            {timeline.map((t, i) => (
              <li key={t.period} data-entry className="relative">
                <span
                  className={`absolute -left-8 top-1.5 h-[11px] w-[11px] rounded-full border-2 border-accent ${i === 0 ? "bg-accent shadow-[0_0_0_5px_rgb(var(--accent)/0.15)]" : "bg-bg"}`}
                  aria-hidden
                />
                <p className="font-mono text-xs uppercase tracking-wider text-subtle">{t.period}</p>
                <p className="mt-1 font-display text-lg font-semibold">
                  {t.title} <span className="font-normal text-muted">· {t.org}</span>
                </p>
                <p className="mt-0.5 text-sm text-muted">{t.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>
    </div>
  );
}
