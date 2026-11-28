import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, User } from "lucide-react";
import { caseStudies } from "../data/content";
import { DIGITS, MOTION, ScrollTrigger, TOKENS, gsap, useGSAP } from "../lib/gsap";
import { SectionHeader, Words } from "./ui";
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
  const root = useRef(null);
  const num = String(index + 1).padStart(2, "0");

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        // A gradient rule draws across the top of the case as it scrolls in.
        gsap.fromTo("[data-cs='rule']", { scaleX: 0 }, {
          scaleX: 1, ease: "none",
          scrollTrigger: { trigger: root.current, start: "top 92%", end: "top 45%", scrub: 0.6 },
        });

        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: { trigger: root.current, start: "top 72%", once: true },
        });
        tl.to("[data-cs='num']", { duration: 0.8, scrambleText: { text: num, chars: DIGITS, speed: 0.4 } })
          .to("[data-cs='org']", { duration: 0.8, scrambleText: { text: "{original}", chars: TOKENS, speed: 0.7 } }, 0)
          .from("[data-w]", { yPercent: 110, duration: 0.9, stagger: 0.035, ease: "power4.out" }, 0.1)
          .from("[data-cs='fade']", { y: 18, autoAlpha: 0, duration: 0.7, stagger: 0.08 }, 0.35)
          // The diagram card wipes open from the top with a scan line passing through it.
          .from("[data-cs='panel']", { clipPath: "inset(0% 0% 100% 0% round 16px)", duration: 1.1, ease: "expo.out" }, 0.2)
          .fromTo("[data-cs='scan']", { yPercent: -120, autoAlpha: 1 }, { yPercent: 900, autoAlpha: 0, duration: 1.4, ease: "power2.inOut" }, 0.5)
          .from("[data-cs='chip']", { y: 8, scale: 0.85, autoAlpha: 0, duration: 0.4, stagger: 0.04, ease: "back.out(2)" }, 0.9);

        // What I built: each line is written out in turn, its bullet popping in first.
        gsap.utils.toArray("[data-cs='item']", root.current).forEach((li, i) => {
          gsap.timeline({ scrollTrigger: { trigger: li, start: "top 88%", once: true }, delay: i * 0.06 })
            .from(li.querySelector("[data-dot]"), { scale: 0, duration: 0.4, ease: "back.out(3)" })
            .from(li.querySelector("[data-txt]"), { x: -14, autoAlpha: 0, duration: 0.6, ease: "power3.out" }, 0.05);
        });

        // The headline figure decodes into place and its card pulses once.
        gsap.timeline({ scrollTrigger: { trigger: q("[data-cs='hl']")[0], start: "top 85%", once: true } })
          .from("[data-cs='hl']", { scale: 0.92, autoAlpha: 0, duration: 0.6, ease: "back.out(1.6)" })
          .to("[data-cs='hlv']", { duration: 1, scrambleText: { text: c.highlight.value, chars: DIGITS + "+.,", speed: 0.5 } }, 0.1)
          .fromTo("[data-cs='hl']", { boxShadow: "0 0 0 0 rgb(var(--accent) / 0.35)" },
            { boxShadow: "0 0 0 14px rgb(var(--accent) / 0)", duration: 1, ease: "power2.out" }, 0.6)
          .from("[data-cs='outcome']", { y: 12, autoAlpha: 0, duration: 0.7, ease: "power3.out" }, 0.3);
      });
    },
    { scope: root }
  );

  return (
    <article id={c.id} ref={root} className="relative scroll-mt-24 border-t hairline py-16 first:border-t-0 first:pt-0 sm:py-20 lg:scroll-mt-36">
      {index > 0 && (
        <span
          data-cs="rule"
          className="absolute -top-px left-0 h-px w-full origin-left bg-gradient-to-r from-accent via-accent3 to-transparent"
          aria-hidden
        />
      )}
      <div className="grid gap-10 lg:grid-cols-[1fr_minmax(0,30rem)] lg:gap-14">
        <div className="min-w-0">
          <div className="flex items-center gap-4">
            <span
              data-cs="num"
              aria-hidden
              className="font-display text-5xl font-semibold leading-none text-transparent [-webkit-text-stroke:1px_rgb(var(--accent))] sm:text-6xl"
            >
              {num}
            </span>
            <span data-cs="org" className="min-w-0 font-mono text-xs uppercase leading-relaxed tracking-wider text-subtle">{c.org}</span>
          </div>
          <h3 className="mt-5 font-display text-2xl font-semibold leading-tight tracking-tight sm:text-3xl lg:text-[2.1rem]">
            <Words text={c.title} />
          </h3>
          <p data-cs="fade" className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{c.summary}</p>

          <p data-cs="fade" className="mt-6 flex gap-3 rounded-xl border hairline bg-elevated/40 px-4 py-3 text-sm text-muted">
            <User size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden />
            <span>
              <span className="font-semibold text-fg">My role. </span>
              {c.role}
            </span>
          </p>

          <h4 data-cs="fade" className="mt-8 font-mono text-xs uppercase tracking-wider text-subtle">What I built</h4>
          <ul className="mt-4 space-y-3">
            {c.built.map((b) => (
              <li key={b} data-cs="item" className="flex gap-3 text-[15px] leading-relaxed text-muted">
                <span data-dot className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                <span data-txt>{b}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 grid gap-4 sm:grid-cols-[auto_1fr] sm:items-center">
            <div data-cs="hl" className="rounded-2xl bg-accent/10 px-5 py-4 ring-1 ring-accent/20">
              <p className="font-display text-3xl font-semibold tracking-tight text-accent">
                <span className="sr-only">{c.highlight.value}</span>
                <span data-cs="hlv" aria-hidden className="whitespace-nowrap">{c.highlight.value}</span>
              </p>
              <p className="mt-1 max-w-[14rem] text-xs leading-snug text-muted">{c.highlight.label}</p>
            </div>
            <p data-cs="outcome" className="text-[15px] leading-relaxed text-fg">{c.outcome}</p>
          </div>
        </div>

        <div className="min-w-0 lg:sticky lg:top-36 lg:self-start">
          <div data-cs="panel" className="relative">
            <Pipeline pipeline={c.pipeline} />
            <span
              data-cs="scan"
              className="pointer-events-none invisible absolute inset-x-0 top-0 z-20 h-16 bg-gradient-to-b from-transparent via-accent/25 to-transparent"
              aria-hidden
            />
          </div>
          {c.dashboards && <Dashboards names={c.dashboards} />}
          <div className="mt-4">
            <ul className="flex flex-wrap gap-2" aria-label="Technologies">
              {c.stack.map((s) => (
                <li key={s} data-cs="chip" className="chip">{s}</li>
              ))}
            </ul>
            {c.stackNote && <p className="mt-2 text-xs italic text-subtle">{c.stackNote}</p>}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function CaseStudies() {
  const root = useRef(null);

  useGSAP(
    () => {
      const chips = gsap.utils.toArray("[data-case-chip]", root.current);
      const bar = root.current.querySelector("[data-case-bar]");
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        gsap.from(chips, {
          y: 12, autoAlpha: 0, duration: 0.5, stagger: 0.07, ease: "power3.out",
          scrollTrigger: { trigger: "[data-case-nav]", start: "top 88%", once: true },
        });
        // Progress through the four cases fills the bar under the case list.
        gsap.fromTo(bar, { scaleX: 0 }, {
          scaleX: 1, ease: "none",
          scrollTrigger: { trigger: "[data-cases]", start: "top 40%", end: "bottom 60%", scrub: 0.3 },
        });
      });
      // The case you're reading is marked in the list (with or without motion).
      const triggers = caseStudies.map((c, i) =>
        ScrollTrigger.create({
          trigger: `#${c.id}`,
          start: "top 50%",
          end: "bottom 50%",
          onToggle: (self) => chips[i]?.toggleAttribute("data-on", self.isActive),
        })
      );
      return () => triggers.forEach((t) => t.kill());
    },
    { scope: root }
  );

  return (
    <section id="work" ref={root} className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeader
          eyebrow="Selected work"
          title="What I've built, and how."
          intro="Four pieces of work, each with what the problem was, what I owned and how the system fits together."
        />
        <nav
          data-case-nav
          aria-label="Case studies"
          className="relative z-30 -mx-5 mb-14 px-5 py-3 sm:-mx-8 sm:px-8 lg:sticky lg:top-16 lg:bg-bg/85 lg:backdrop-blur-xl"
        >
          <div className="flex flex-wrap gap-2">
            {caseStudies.map((c, i) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                data-case-chip
                className="chip group gap-2 px-3.5 py-1.5 text-sm hover:border-accent/40 hover:text-fg data-[on]:border-accent/50 data-[on]:bg-accent/10 data-[on]:text-fg"
              >
                <span className="font-mono text-[11px] text-accent">0{i + 1}</span>
                {c.short}
                <ArrowUpRight size={13} className="opacity-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ))}
          </div>
          <span className="absolute inset-x-5 bottom-0 hidden h-px bg-[rgb(var(--line)/0.1)] sm:inset-x-8 lg:block" aria-hidden>
            <span data-case-bar className="block h-full origin-left bg-gradient-to-r from-accent to-accent3" />
          </span>
        </nav>
        <div data-cases>
          {caseStudies.map((c, i) => (
            <CaseStudy key={c.id} c={c} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
