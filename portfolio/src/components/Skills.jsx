import { motion } from "framer-motion";
import { Activity, Brain, Database, Network, Server, Sparkles } from "lucide-react";
import { skills } from "../data/content";
import { Section, SectionHeader, item, onSpotlightMove, stagger } from "./ui";

const icons = { sparkles: Sparkles, database: Database, network: Network, activity: Activity, brain: Brain, server: Server };

export default function Skills() {
  return (
    <Section id="skills" className="bg-surface/40">
      <SectionHeader
        eyebrow="Skills"
        title="The toolkit."
        intro="Across the GenAI stack: retrieval, graphs and models, plus the infrastructure and observability that keep them running."
      />

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {skills.map((s) => {
          const Icon = icons[s.icon];
          return (
            <motion.div
              key={s.group}
              variants={item}
              onPointerMove={onSpotlightMove}
              className="card spotlight group p-6 transition-colors duration-300 hover:border-accent/30"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/15 text-accent ring-1 ring-accent/20 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-[-4deg]">
                  <Icon size={19} />
                </span>
                <h3 className="font-display text-lg font-semibold">{s.group}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {s.items.map((t) => (
                  <li key={t} className="chip transition-colors hover:border-accent/40 hover:text-fg">{t}</li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </motion.div>
    </Section>
  );
}
