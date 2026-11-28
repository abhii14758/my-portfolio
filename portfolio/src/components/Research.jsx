import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, Github, Presentation } from "lucide-react";
import { profile, projects, research } from "../data/content";
import { Section, SectionHeader, item, onSpotlightMove, stagger } from "./ui";

export default function Research() {
  return (
    <Section id="research" className="bg-surface/40">
      <SectionHeader
        eyebrow="Research & projects"
        title="Published work and side projects."
        intro="Research in medical imaging and climate data, and projects across deep learning, full-stack LLM apps and developer tooling."
      />

      <motion.ul
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="grid gap-4 md:grid-cols-3"
      >
        {research.map((r) => {
          const Icon = r.type === "Publication" ? BookOpen : Presentation;
          return (
            <motion.li key={r.title} variants={item} className="card flex flex-col p-6">
              <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-accent">
                <Icon size={14} /> {r.type}
              </span>
              <p className="mt-3 font-display text-[17px] font-medium leading-snug">{r.title}</p>
              {r.meta && <p className="mt-auto pt-4 text-xs text-subtle">{r.meta}</p>}
            </motion.li>
          );
        })}
      </motion.ul>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {projects.map((p) => {
          const Wrapper = p.repo ? motion.a : motion.div;
          return (
            <Wrapper
              key={p.title}
              variants={item}
              {...(p.repo ? { href: p.repo, target: "_blank", rel: "noreferrer" } : {})}
              onPointerMove={onSpotlightMove}
              className="card spotlight group flex flex-col p-6 transition-colors duration-300 hover:border-accent/30"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium uppercase tracking-wider text-subtle">{p.kind}</span>
                {p.repo && <Github size={16} className="text-subtle transition-colors group-hover:text-accent" aria-label="Code on GitHub" />}
              </div>
              <h3 className="mt-3 font-display text-lg font-semibold leading-snug">{p.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.description}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <li key={s} className="chip px-2.5 py-0.5 text-[11px]">{s}</li>
                ))}
              </ul>
            </Wrapper>
          );
        })}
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
