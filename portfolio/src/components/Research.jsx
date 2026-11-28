import { useRef } from "react";
import { ArrowUpRight, BookOpen, Github, GraduationCap, Presentation } from "lucide-react";
import { profile, projects, research } from "../data/content";
import { MOTION, ScrollTrigger, gsap, useGSAP, useMagnet, useTilt } from "../lib/gsap";
import { Section, SectionHeader, onSpotlightMove } from "./ui";

export default function Research() {
  const root = useRef(null);
  useTilt(root);
  useMagnet(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        // Cards flip up out of the page in batches as they enter.
        gsap.set("[data-card]", { transformPerspective: 900, transformOrigin: "50% 100%" });
        ScrollTrigger.batch("[data-card]", {
          start: "top 88%",
          once: true,
          onEnter: (els) =>
            gsap.from(els, { y: 40, rotationX: -14, autoAlpha: 0, duration: 0.9, stagger: 0.1, ease: "power3.out", overwrite: true }),
        });
        // A citation underline draws beneath each publication's details.
        gsap.utils.toArray("[data-cite]").forEach((el) =>
          gsap.from(el, { scaleX: 0, transformOrigin: "left", duration: 0.9, ease: "power2.inOut", scrollTrigger: { trigger: el, start: "top 92%", once: true } })
        );
      });
    },
    { scope: root }
  );

  return (
    <div ref={root}>
    <Section id="research" className="bg-surface/40">
      <SectionHeader
        eyebrow="Research & projects"
        title="Published work and side projects."
        intro="Research in medical imaging and climate data, and projects across deep learning, full-stack LLM apps and developer tooling."
      />

      <ul className="grid gap-4 md:grid-cols-3">
        {research.map((r) => {
          const Icon = r.type === "Publication" ? BookOpen : Presentation;
          return (
            <li key={r.title} data-card className="card flex flex-col p-6">
              <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-accent">
                <Icon size={14} /> {r.type}
              </span>
              <p className="mt-3 font-display text-[17px] font-medium leading-snug">{r.title}</p>
              {r.meta && (
                <div className="mt-auto pt-4">
                  <span data-cite className="mb-3 block h-px w-12 bg-gradient-to-r from-accent to-accent3" aria-hidden />
                  <p className="text-xs leading-relaxed text-subtle">{r.meta}</p>
                  {r.scholar && (
                    <a
                      href={r.scholar}
                      target="_blank"
                      rel="noreferrer"
                      className="group mt-3 inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
                    >
                      View on Google Scholar
                      <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ul>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {projects.map((p) => {
          const Wrapper = p.repo ? "a" : "div";
          return (
            <Wrapper
              key={p.title}
              data-card
              data-tilt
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
      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <a href={profile.socials.scholar} target="_blank" rel="noreferrer" data-magnet className="btn-ghost group">
          <GraduationCap size={16} /> Google Scholar profile
          <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
        <a href={profile.socials.github} target="_blank" rel="noreferrer" data-magnet className="btn-ghost group">
          <Github size={16} /> More on GitHub
          <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
    </Section>
    </div>
  );
}
