import { useRef } from "react";
import { ArrowDown, ArrowRight, Download, Github, GraduationCap, Linkedin, Mail, MapPin } from "lucide-react";
import { profile } from "../data/content";
import { MOTION, TOKENS, gsap, useGSAP, useMagnet } from "../lib/gsap";
import VectorField from "./VectorField";
import Terminal from "./Terminal";

export default function Intro() {
  const root = useRef(null);
  useMagnet(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from("[data-i='hello']", { y: 14, autoAlpha: 0, duration: 0.5 })
          .to("[data-i='name']", {
            duration: 1.3,
            scrambleText: { text: profile.name, chars: TOKENS, revealDelay: 0.25, speed: 0.5 },
          }, "-=0.15")
          .from("[data-i='fade']", { y: 22, autoAlpha: 0, duration: 0.8, stagger: 0.08 }, "-=0.9")
          .from("[data-i='terminal']", { y: 28, autoAlpha: 0, duration: 1, ease: "expo.out" }, 0.3);

        // "I work on …" cycles through focus areas, decoding each like a token stream.
        const words = profile.focus;
        const cycle = gsap.timeline({ repeat: -1, delay: 2.4 });
        words.forEach((_, i) => {
          const next = words[(i + 1) % words.length];
          cycle.to("[data-i='focus']", { duration: 0.9, scrambleText: { text: next, chars: TOKENS, speed: 0.6 } }, "+=1.9");
        });

        // The greeting deletes and retypes itself every few seconds, like a prompt being re-run.
        const greet = root.current.querySelector("[data-i='greet']");
        const full = profile.greeting;
        const typed = { n: full.length };
        const show = () => { greet.textContent = full.slice(0, Math.round(typed.n)); };
        gsap.timeline({ repeat: -1, repeatDelay: 6, delay: 5 })
          .to(typed, { n: 0, duration: 0.45, ease: "none", onUpdate: show })
          .to(typed, { n: full.length, duration: 0.9, ease: "none", onUpdate: show }, "+=0.5");

        // Every so often the name briefly re-decodes, a small glitch that keeps the hero alive.
        gsap.timeline({ repeat: -1, repeatDelay: 7.5, delay: 7 }).to("[data-i='name']", {
          duration: 0.7,
          scrambleText: { text: profile.name, chars: TOKENS, speed: 1, revealDelay: 0.1 },
        });

        // The intro text drifts and fades a little as you scroll past it. The terminal stays solid, since people use it.
        gsap.to("[data-i='content']", {
          yPercent: -8, autoAlpha: 0.35, ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: root }
  );

  return (
    <section id="top" ref={root} className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28">
      <div className="grid-bg pointer-events-none absolute inset-0 -z-20" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_90%_75%_at_60%_45%,black_35%,transparent_80%)]"
        aria-hidden
      >
        <VectorField />
      </div>

      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
          <div data-i="content">
            <p data-i="hello" className="font-mono text-sm text-accent">
              <span className="sr-only">{profile.greeting}</span>
              <span aria-hidden>
                <span className="caret-blink">&gt;</span>{" "}
                <span data-i="greet">{profile.greeting}</span>
                <span className="caret-blink ml-1 inline-block h-[1em] w-[0.55em] translate-y-[2px] bg-accent" />
              </span>
            </p>
            <h1 className="mt-3 font-display text-[3.2rem] font-semibold leading-[0.95] tracking-tight sm:text-7xl xl:text-[5.5rem]">
              <span className="sr-only">{profile.name}</span>
              <span data-i="name" aria-hidden className="block sm:whitespace-nowrap">{profile.name}</span>
            </h1>

            <p data-i="fade" className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-base text-muted sm:text-lg">
              <span className="font-semibold text-fg">{profile.role}</span>
              <span className="h-1 w-1 rounded-full bg-subtle" aria-hidden />
              <span>{profile.company}</span>
              <span className="h-1 w-1 rounded-full bg-subtle" aria-hidden />
              <span className="inline-flex items-center gap-1"><MapPin size={15} className="text-accent" /> {profile.location}</span>
            </p>

            <p data-i="fade" className="mt-7 font-display text-[1.4rem] font-medium tracking-tight sm:text-3xl">
              I work on{" "}
              <span className="sr-only">{profile.focus.join(", ")}</span>
              {/* On phones the rotating phrase gets its own line, so a long phrase never pushes the text below it around. */}
              <span className="block whitespace-nowrap sm:inline">
                <span data-i="focus" aria-hidden className="text-gradient text-shimmer">{profile.focus[0]}</span>
                <span aria-hidden className="ml-0.5 inline-block w-[0.5ch] animate-pulse-dot text-accent2">_</span>
              </span>
            </p>

            <p data-i="fade" className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{profile.intro}</p>

            <ul data-i="fade" className="mt-6 flex flex-wrap gap-2">
              {profile.facts.map((f) => (
                <li key={f} className="chip">{f}</li>
              ))}
            </ul>

            <div data-i="fade" className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#work" data-magnet className="btn-primary">
                See my work <ArrowRight size={16} />
              </a>
              <a href={profile.resume} download data-magnet className="btn-ghost">
                <Download size={16} /> Résumé
              </a>
              <span className="mx-1 hidden h-6 w-px bg-[rgb(var(--line)/0.16)] sm:block" aria-hidden />
              {/* The profile icons wrap as one group, so a phone never leaves one icon alone on a line. */}
              <div className="flex items-center gap-3">
              <a href={profile.socials.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub">
                <Github size={17} />
              </a>
              <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn">
                <Linkedin size={17} />
              </a>
              <a href={profile.socials.scholar} target="_blank" rel="noreferrer" className="icon-btn" aria-label="Google Scholar">
                <GraduationCap size={17} />
              </a>
              <a href={`mailto:${profile.email}`} className="icon-btn" aria-label="Email">
                <Mail size={17} />
              </a>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[460px] lg:mr-0">
            <div data-i="terminal">
              <Terminal />
            </div>
            <p className="mt-5 hidden text-center font-mono text-[11px] text-subtle [@media(pointer:fine)]:block">move your cursor: the field runs a top-k search</p>
          </div>
        </div>
      </div>

      <a
        href="#glance"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs text-subtle hover:text-fg lg:flex"
      >
        <ArrowDown size={14} className="animate-float" /> Scroll
      </a>
    </section>
  );
}
