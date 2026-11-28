import { motion } from "framer-motion";
import { ArrowUpRight, User } from "lucide-react";
import { caseStudies } from "../data/content";
import { Reveal, SectionHeader } from "./ui";
import Pipeline from "./Pipeline";

// Decorative dashboard panels for the observability case. Shapes only, no data.
const sparks = [
  "M0 30 L12 26 L24 28 L36 18 L48 22 L60 12 L72 16 L84 8 L96 12 L108 6 L120 10",
  "M0 20 L12 22 L24 14 L36 24 L48 16 L60 20 L72 10 L84 18 L96 12 L108 16 L120 8",
  "M0 26 L12 24 L24 25 L36 20 L48 21 L60 22 L72 18 L84 19 L96 16 L108 17 L120 15",
  "M0 14 L12 18 L24 12 L36 16 L48 10 L60 22 L72 14 L84 18 L96 12 L108 20 L120 14",
];

function Dashboards({ names }) {
  return (
    <div className="card mt-4 p-4">
      <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-subtle">
        <span>grafana / dashboards</span>
        <span>illustrative layout</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {names.map((n, i) => (
          <div key={n} className="rounded-lg border hairline bg-elevated/50 p-3">
            <p className="truncate text-[11px] font-medium text-muted">{n}</p>
            <svg viewBox="0 0 120 34" className="mt-2 h-8 w-full" aria-hidden>
              <motion.path
                d={sparks[i % sparks.length]}
                fill="none"
                stroke="rgb(var(--accent))"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.2 + i * 0.15, ease: "easeOut" }}
              />
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
}

function CaseStudy({ c, index }) {
  return (
    <article id={c.id} className="scroll-mt-24 border-t hairline py-16 first:border-t-0 first:pt-0 sm:py-20">
      <div className="grid gap-10 lg:grid-cols-[1fr_minmax(0,30rem)] lg:gap-14">
        <div>
          <Reveal>
            <div className="flex items-center gap-4">
              <span className="font-display text-5xl font-semibold leading-none text-transparent [-webkit-text-stroke:1px_rgb(var(--accent))] sm:text-6xl">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="font-mono text-xs uppercase tracking-wider text-subtle">{c.org}</span>
            </div>
            <h3 className="mt-5 font-display text-2xl font-semibold leading-tight tracking-tight sm:text-3xl lg:text-[2.1rem]">
              {c.title}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{c.summary}</p>
          </Reveal>

          <Reveal delay={0.05}>
            <p className="mt-6 flex gap-3 rounded-xl border hairline bg-elevated/40 px-4 py-3 text-sm text-muted">
              <User size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden />
              <span>
                <span className="font-semibold text-fg">My role. </span>
                {c.role}
              </span>
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <h4 className="mt-8 font-mono text-xs uppercase tracking-wider text-subtle">What I built</h4>
            <ul className="mt-4 space-y-3">
              {c.built.map((b) => (
                <li key={b} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="mt-8 grid gap-4 sm:grid-cols-[auto_1fr] sm:items-center">
              <div className="rounded-2xl bg-accent/10 px-5 py-4 ring-1 ring-accent/20">
                <p className="font-display text-3xl font-semibold tracking-tight text-accent">{c.highlight.value}</p>
                <p className="mt-1 max-w-[14rem] text-xs leading-snug text-muted">{c.highlight.label}</p>
              </div>
              <p className="text-[15px] leading-relaxed text-fg">{c.outcome}</p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:sticky lg:top-24 lg:self-start">
          <Pipeline pipeline={c.pipeline} />
          {c.dashboards && <Dashboards names={c.dashboards} />}
          <div className="mt-4">
            <ul className="flex flex-wrap gap-2" aria-label="Technologies">
              {c.stack.map((s) => (
                <li key={s} className="chip">{s}</li>
              ))}
            </ul>
            {c.stackNote && <p className="mt-2 text-xs italic text-subtle">{c.stackNote}</p>}
          </div>
        </Reveal>
      </div>
    </article>
  );
}

export default function CaseStudies() {
  return (
    <section id="work" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeader
          eyebrow="Selected work"
          title="What I've built, and how."
          intro="Four pieces of work, each with what the problem was, what I owned and how the system fits together."
        />
        <nav aria-label="Case studies" className="mb-14 flex flex-wrap gap-2">
          {caseStudies.map((c, i) => (
            <a key={c.id} href={`#${c.id}`} className="chip group gap-2 px-3.5 py-1.5 text-sm hover:border-accent/40 hover:text-fg">
              <span className="font-mono text-[11px] text-accent">0{i + 1}</span>
              {c.short}
              <ArrowUpRight size={13} className="opacity-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          ))}
        </nav>
        {caseStudies.map((c, i) => (
          <CaseStudy key={c.id} c={c} index={i} />
        ))}
      </div>
    </section>
  );
}
