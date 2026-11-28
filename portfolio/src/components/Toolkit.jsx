import { motion } from "framer-motion";
import { caseStudies, toolkit } from "../data/content";
import { Section, SectionHeader, item, stagger } from "./ui";

const names = Object.fromEntries(caseStudies.map((c) => [c.id, c.short]));

export default function Toolkit() {
  return (
    <Section id="toolkit">
      <SectionHeader
        eyebrow="Toolkit"
        title="Tools I've used on real work."
        intro="Each group links to the work where I used it."
      />
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="divide-y overflow-hidden rounded-2xl border hairline [&>*]:hairline"
      >
        {toolkit.map((t) => (
          <motion.div
            key={t.group}
            variants={item}
            className="grid gap-4 bg-surface/50 p-5 transition-colors hover:bg-elevated/50 sm:p-6 md:grid-cols-[14rem_1fr_auto] md:items-center"
          >
            <h3 className="font-display font-semibold">{t.group}</h3>
            <ul className="flex flex-wrap gap-2">
              {t.items.map((s) => (
                <li key={s} className="chip">{s}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-x-3 gap-y-1 md:justify-end">
              {t.usedIn.map((id) => (
                <a key={id} href={`#${id}`} className="whitespace-nowrap font-mono text-[11px] text-accent underline-offset-4 hover:underline">
                  → {names[id]}
                </a>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
