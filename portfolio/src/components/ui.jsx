import { useRef } from "react";
import { motion } from "framer-motion";
import { MOTION, TOKENS, gsap, useGSAP } from "../lib/gsap";

const ease = [0.22, 1, 0.36, 1];

/** Fades and lifts children into view once. Framer's MotionConfig turns the motion off for reduced-motion users. */
export function Reveal({ children, delay = 0, y = 24, className = "", as = "div" }) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease, delay }}
    >
      {children}
    </Comp>
  );
}

export const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

export const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

/**
 * Splits text into words that can rise out of a mask. Screen readers get the plain
 * text once; the animated copies are hidden from them.
 */
export function Words({ text, className = "" }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden className={className}>
        {text.split(" ").map((w, i) => (
          <span key={i}>
            <span className="inline-block overflow-hidden pb-[0.12em] align-top -mb-[0.12em]">
              <span data-w className="inline-block">{w}</span>
            </span>{" "}
          </span>
        ))}
      </span>
    </>
  );
}

/** Rises [data-w] words and decodes [data-decode] text inside scope when it scrolls into view. */
export function useHeaderMotion(scope) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        const st = { trigger: scope.current, start: "top 82%", once: true };
        const tl = gsap.timeline({ scrollTrigger: st, defaults: { ease: "power4.out" } });
        tl.from("[data-eb-line]", { scaleX: 0, transformOrigin: "left", duration: 0.6 })
          .to("[data-decode]", {
            duration: 0.9,
            scrambleText: { text: "{original}", chars: TOKENS, speed: 0.6, revealDelay: 0.1 },
          }, 0)
          .from("[data-w]", { yPercent: 110, duration: 0.9, stagger: 0.045 }, 0.1)
          .from("[data-intro]", { y: 16, autoAlpha: 0, duration: 0.8, ease: "power3.out" }, 0.35);
      });
    },
    { scope }
  );
}

export function SectionHeader({ eyebrow, title, intro }) {
  const ref = useRef(null);
  useHeaderMotion(ref);
  return (
    <div ref={ref} className="mb-12 max-w-2xl md:mb-16">
      <span className="eyebrow">
        <span data-eb-line className="h-px w-6 bg-accent" aria-hidden />
        <span data-decode>{eyebrow}</span>
      </span>
      <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
        <Words text={title} />
      </h2>
      {intro && (
        <p data-intro className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{intro}</p>
      )}
    </div>
  );
}

/** Tracks the pointer so `.spotlight` cards can draw a soft glow under it. */
export function onSpotlightMove(e) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export function Section({ id, children, className = "" }) {
  return (
    <section id={id} className={`relative py-24 sm:py-32 ${className}`}>
      <div className="container-x">{children}</div>
    </section>
  );
}
