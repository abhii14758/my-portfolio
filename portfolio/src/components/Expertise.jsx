import { motion } from "framer-motion";
import { Activity, ArrowRight, Brain, FileText, Search } from "lucide-react";
import { strengths } from "../data/content";
import { Section, SectionHeader, item, onSpotlightMove, stagger } from "./ui";

const icons = { search: Search, file: FileText, activity: Activity, brain: Brain };

export default function Expertise() {
  return (
    <Section id="expertise">
      <SectionHeader
        eyebrow="Where I'm strong"
        title="Four things I do well, and the work that proves it."
      />
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="grid gap-5 md:grid-cols-2"
      >
        {strengths.map((s, i) => {
          const Icon = icons[s.icon];
          return (
            <motion.a
              key={s.title}
              href={`#${s.link}`}
              variants={item}
              onPointerMove={onSpotlightMove}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              className="card spotlight group flex flex-col p-7 transition-colors duration-300 hover:border-accent/30 sm:p-8"
            >
              <div className="flex items-start justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent/15 text-accent ring-1 ring-accent/20 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                  <Icon size={22} />
                </span>
                <span className="font-mono text-xs text-subtle">0{i + 1}</span>
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold tracking-tight sm:text-2xl">{s.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{s.text}</p>
              <ul className="mt-6 space-y-2 border-t hairline pt-5">
                {s.proof.map((p) => (
                  <li key={p} className="flex gap-2.5 text-sm text-fg">
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                See the case study
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </span>
            </motion.a>
          );
        })}
      </motion.div>
    </Section>
  );
}
