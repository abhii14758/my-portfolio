import { useRef } from "react";
import { ArrowDown, ArrowRight, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { profile } from "../data/content";
import { MOTION, gsap, useGSAP } from "../lib/gsap";
import VectorField from "./VectorField";
import portrait from "../assets/abhi.webp";

const TOKENS = "01<>/{}[]#=+*";

/** Pulls an element a few pixels toward the pointer. */
function useMagnet(scope) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION} and (pointer: fine)`, () => {
        const els = gsap.utils.toArray("[data-magnet]");
        const offs = els.map((el) => {
          const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
          const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
          const move = (e) => {
            const r = el.getBoundingClientRect();
            xTo((e.clientX - r.left - r.width / 2) * 0.25);
            yTo((e.clientY - r.top - r.height / 2) * 0.35);
          };
          const leave = () => { xTo(0); yTo(0); };
          el.addEventListener("pointermove", move);
          el.addEventListener("pointerleave", leave);
          return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
        });
        return () => offs.forEach((f) => f());
      });
    },
    { scope }
  );
}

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
          .from("[data-i='portrait']", { clipPath: "inset(100% 0% 0% 0%)", duration: 1.2, ease: "expo.out" }, 0.25)
          .fromTo("[data-i='scan']", { yPercent: -100, autoAlpha: 1 }, { yPercent: 1000, autoAlpha: 0, duration: 1.6, ease: "power2.inOut" }, 0.9)
          .from("[data-i='tag']", { scale: 0.6, autoAlpha: 0, duration: 0.5, ease: "back.out(2)" }, 1.4);

        // "I work on …" cycles through focus areas, decoding each like a token stream.
        const words = profile.focus;
        const cycle = gsap.timeline({ repeat: -1, delay: 2.4 });
        words.forEach((_, i) => {
          const next = words[(i + 1) % words.length];
          cycle.to("[data-i='focus']", { duration: 0.9, scrambleText: { text: next, chars: TOKENS, speed: 0.6 } }, "+=1.9");
        });

        // The intro drifts and fades a little as you scroll past it.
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
        <div data-i="content" className="grid items-center gap-14 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
          <div>
            <p data-i="hello" className="font-mono text-sm text-accent">
              <span aria-hidden>&gt; </span>{profile.greeting}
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

            <p data-i="fade" className="mt-7 font-display text-2xl font-medium tracking-tight sm:text-3xl">
              I work on{" "}
              <span className="sr-only">{profile.focus.join(", ")}</span>
              <span data-i="focus" aria-hidden className="text-gradient">{profile.focus[0]}</span>
              <span aria-hidden className="ml-0.5 inline-block w-[0.5ch] animate-pulse-dot text-accent2">_</span>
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
              <a href={profile.socials.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub">
                <Github size={17} />
              </a>
              <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn">
                <Linkedin size={17} />
              </a>
              <a href={`mailto:${profile.email}`} className="icon-btn" aria-label="Email">
                <Mail size={17} />
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[340px] lg:mr-0">
            <div className="bbox relative">
              <div className="bbox-c relative">
                <span
                  data-i="tag"
                  className="absolute -top-9 left-0 z-10 rounded-md bg-accent px-2 py-1 font-mono text-[11px] font-semibold text-accent-fg"
                >
                  ai_ml_engineer · 0.99
                </span>
                <div data-i="portrait" className="relative overflow-hidden rounded-2xl border hairline bg-elevated">
                  <img
                    src={portrait}
                    alt="Portrait of Abhi Bhimani"
                    width="720"
                    height="900"
                    fetchpriority="high"
                    className="aspect-[4/5] w-full object-cover"
                  />
                  <div
                    data-i="scan"
                    className="pointer-events-none invisible absolute inset-x-0 top-0 h-[10%] bg-gradient-to-b from-transparent via-accent/50 to-transparent"
                    aria-hidden
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/40 via-transparent to-transparent" aria-hidden />
                </div>
              </div>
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
