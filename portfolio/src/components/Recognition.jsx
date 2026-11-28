import { motion } from "framer-motion";
import { Award, BookOpen, GraduationCap, Presentation } from "lucide-react";
import { education, recognition } from "../data/content";
import { Reveal, Section, SectionHeader, item, stagger } from "./ui";

const iconFor = { Publication: BookOpen, "Conference poster": Presentation, Certification: Award };

export default function Recognition() {
  return (
    <Section id="recognition">
      <SectionHeader eyebrow="Research & education" title="Publications, talks and learning." />

      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <motion.ul
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="divide-y overflow-hidden rounded-2xl border hairline [&>*]:hairline"
        >
          {recognition.map((r) => {
            const Icon = iconFor[r.type] || Award;
            return (
              <motion.li key={r.title} variants={item} className="group flex gap-4 bg-surface/50 p-5 transition-colors hover:bg-elevated/60 sm:p-6">
                <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent/15 text-accent">
                  <Icon size={17} />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-subtle">{r.type}</p>
                  <p className="mt-1 leading-snug text-fg">{r.title}</p>
                </div>
              </motion.li>
            );
          })}
        </motion.ul>

        <Reveal delay={0.1}>
          <div className="card relative h-full overflow-hidden p-7">
            <div
              className="pointer-events-none absolute -bottom-20 -right-20 h-56 w-56 rounded-full opacity-50 blur-3xl"
              style={{ background: "radial-gradient(closest-side, rgb(var(--accent2) / 0.5), transparent)" }}
              aria-hidden
            />
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/15 text-accent">
              <GraduationCap size={21} />
            </span>
            <p className="mt-6 font-mono text-xs uppercase tracking-wider text-subtle">{education.period}</p>
            <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">{education.degree}</h3>
            <p className="mt-2 text-muted">{education.school}</p>
            <div className="mt-8 flex items-baseline gap-2">
              <span className="font-display text-5xl font-semibold tracking-tight text-gradient">9.07</span>
              <span className="text-sm text-subtle">/ 10 CGPA</span>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
