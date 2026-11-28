import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { profile, timeline } from "../data/content";
import { Reveal, Section, SectionHeader, item, stagger } from "./ui";
import portrait from "../assets/abhi.webp";

export default function About() {
  return (
    <Section id="about" className="bg-surface/40">
      <SectionHeader eyebrow="About" title="A bit about me." />

      <div className="grid gap-12 lg:grid-cols-[minmax(0,320px)_1fr] lg:gap-16">
        <Reveal className="mx-auto w-full max-w-[320px]">
          <div className="group relative">
            <div
              className="absolute -inset-3 -z-10 rounded-[2rem] opacity-60 blur-2xl transition-opacity duration-500 group-hover:opacity-90"
              style={{ background: "linear-gradient(140deg, rgb(var(--accent) / 0.35), rgb(var(--accent2) / 0.3))" }}
              aria-hidden
            />
            <div className="overflow-hidden rounded-[1.75rem] border hairline">
              <img
                src={portrait}
                alt="Portrait of Abhi Bhimani"
                width="720"
                height="900"
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <p className="mt-4 flex items-center justify-center gap-2 text-sm text-subtle">
              <MapPin size={14} className="text-accent" /> {profile.location}
            </p>
          </div>
        </Reveal>

        <div>
          <div className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
            {profile.bio.map((p, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <p className={i === 0 ? "text-fg" : ""}>{p}</p>
              </Reveal>
            ))}
          </div>

          <motion.ol
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="relative mt-12 space-y-7 border-l hairline pl-7"
          >
            {timeline.map((t, i) => (
              <motion.li key={t.period} variants={item} className="relative">
                <span
                  className={`absolute -left-[33px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-accent ${i === 0 ? "bg-accent shadow-[0_0_0_5px_rgb(var(--accent)/0.15)]" : "bg-bg"}`}
                  aria-hidden
                />
                <p className="font-mono text-xs uppercase tracking-wider text-subtle">{t.period}</p>
                <p className="mt-1 font-display text-lg font-semibold">
                  {t.title} <span className="font-normal text-muted">· {t.org}</span>
                </p>
                <p className="mt-0.5 text-sm text-muted">{t.note}</p>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </div>
    </Section>
  );
}
