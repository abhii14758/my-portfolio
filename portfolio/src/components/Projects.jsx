import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { profile, projects } from "../data/content";
import { Section, SectionHeader, item, onSpotlightMove, stagger } from "./ui";

export default function Projects() {
  return (
    <Section id="projects">
      <SectionHeader
        eyebrow="Projects"
        title="Selected projects & research."
        intro="Side projects and research work across full-stack LLM apps, medical imaging, climate data and developer tooling."
      />

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="grid gap-5 md:grid-cols-2"
      >
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            variants={item}
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
            onPointerMove={onSpotlightMove}
            className="card spotlight group flex flex-col overflow-hidden p-7 transition-colors duration-300 hover:border-accent/30"
          >
            <div
              className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br ${p.accent} opacity-60 blur-2xl transition-opacity duration-500 group-hover:opacity-100`}
              aria-hidden
            />
            <div className="relative flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs text-subtle">0{i + 1}</span>
                <p className="mt-3 text-xs font-medium uppercase tracking-wider text-accent">{p.kind}</p>
                <h3 className="mt-2 font-display text-xl font-semibold tracking-tight sm:text-2xl">{p.title}</h3>
              </div>
              {p.repo && (
                <a
                  href={p.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="icon-btn shrink-0"
                  aria-label={`${p.title} on GitHub`}
                >
                  <Github size={17} />
                </a>
              )}
            </div>
            <p className="relative mt-4 flex-1 text-[15px] leading-relaxed text-muted">{p.description}</p>
            <ul className="relative mt-6 flex flex-wrap gap-2" aria-label="Technologies">
              {p.stack.map((s) => (
                <li key={s} className="chip">{s}</li>
              ))}
            </ul>
          </motion.article>
        ))}
      </motion.div>

      <div className="mt-10 flex justify-center">
        <a href={profile.socials.github} target="_blank" rel="noreferrer" className="btn-ghost group">
          <Github size={16} /> More on GitHub
          <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
    </Section>
  );
}
