import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import { Check } from "lucide-react";
import { experience } from "../data/content";
import { Reveal, Section, SectionHeader, onSpotlightMove } from "./ui";

function Points({ points }) {
  return (
    <ul className="mt-4 space-y-3">
      {points.map((p, i) => (
        <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-muted">
          <Check size={16} className="mt-1 shrink-0 text-accent" aria-hidden />
          <span>{p}</span>
        </li>
      ))}
    </ul>
  );
}

function Stack({ items }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
      {items.map((s) => (
        <li key={s} className="chip">{s}</li>
      ))}
    </ul>
  );
}

export default function Experience() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });

  return (
    <Section id="experience" className="bg-surface/40">
      <SectionHeader
        eyebrow="Experience"
        title="Where I've been building."
        intro="Production GenAI at Silver Touch, and applied deep learning research at ISRO's Space Applications Centre."
      />

      <div ref={ref} className="relative">
        {/* Timeline rail that fills as you scroll. */}
        <div className="absolute bottom-0 left-[7px] top-2 w-px bg-[rgb(var(--line)/0.12)] md:left-[calc(11rem+7px)]" aria-hidden>
          <motion.div className="h-full w-full origin-top bg-accent" style={{ scaleY: scrollYProgress }} />
        </div>

        <ol className="space-y-14">
          {experience.map((job) => (
            <li key={job.org} className="relative grid gap-4 pl-9 md:grid-cols-[11rem_1fr] md:gap-10 md:pl-0">
              <span
                className={`absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-accent bg-bg md:left-[11rem] ${
                  job.current ? "shadow-[0_0_0_6px_rgb(var(--accent)/0.15)]" : ""
                }`}
                aria-hidden
              />
              <Reveal className="md:pr-6 md:text-right">
                <p className="font-mono text-xs uppercase tracking-wider text-subtle">{job.period}</p>
                <p className="mt-1 text-sm text-muted">{job.place}</p>
                {job.current && (
                  <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-accent/15 px-2.5 py-0.5 text-xs font-medium text-accent">
                    <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-accent" /> Current
                  </span>
                )}
              </Reveal>

              <div className="md:pl-10">
                <Reveal>
                  <h3 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">{job.role}</h3>
                  <p className="mt-1 text-accent">{job.org}</p>
                  {job.note && <p className="mt-3 text-sm italic text-subtle">{job.note}</p>}
                </Reveal>

                {job.projects ? (
                  <div className="mt-6 grid gap-5">
                    {job.projects.map((p, i) => (
                      <Reveal key={p.name} delay={i * 0.08}>
                        <article
                          onPointerMove={onSpotlightMove}
                          className="card spotlight p-6 transition-colors duration-300 hover:border-accent/30 sm:p-7"
                        >
                          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                            <h4 className="font-display text-lg font-semibold">{p.name}</h4>
                            <span className="text-sm text-subtle">{p.tagline}</span>
                          </div>
                          <Points points={p.points} />
                          <Stack items={p.stack} />
                        </article>
                      </Reveal>
                    ))}
                  </div>
                ) : (
                  <Reveal delay={0.08}>
                    <article onPointerMove={onSpotlightMove} className="card spotlight mt-6 p-6 transition-colors duration-300 hover:border-accent/30 sm:p-7">
                      <Points points={job.points} />
                      <Stack items={job.stack} />
                    </article>
                  </Reveal>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
