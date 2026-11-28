import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../data/content";
import GraphVisual from "./GraphVisual";

const ease = [0.22, 1, 0.36, 1];
const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease, delay },
});

function RotatingWord() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % profile.rotating.length), 2600);
    return () => clearInterval(t);
  }, [reduce]);
  return (
    <span className="relative inline-grid align-bottom">
      {/* Reserve the width of the longest phrase so the line never jumps. */}
      <span className="invisible col-start-1 row-start-1" aria-hidden>
        {profile.rotating.reduce((a, b) => (a.length > b.length ? a : b))}
      </span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={profile.rotating[i]}
          className="text-gradient col-start-1 row-start-1"
          initial={{ y: "60%", opacity: 0, filter: "blur(6px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-60%", opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.45, ease }}
        >
          {profile.rotating[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-32 sm:pt-40 lg:pb-28">
      <div className="grid-bg pointer-events-none absolute inset-0 -z-10" aria-hidden />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(closest-side, rgb(var(--accent2) / 0.35), transparent)" }}
        aria-hidden
      />

      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
        <div>
          <motion.a
            {...fadeUp(0)}
            href="#experience"
            className="group inline-flex items-center gap-2.5 rounded-full border hairline bg-surface/60 py-1.5 pl-2 pr-4 text-xs text-muted backdrop-blur hover:text-fg"
          >
            <span className="flex items-center gap-1.5 rounded-full bg-accent/15 px-2 py-0.5 font-medium text-accent">
              <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-accent" /> Now
            </span>
            {profile.role} at {profile.company}
            <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
          </motion.a>

          <motion.h1
            {...fadeUp(0.08)}
            className="mt-7 font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
          >
            {profile.name}
          </motion.h1>

          <motion.p {...fadeUp(0.16)} className="mt-5 font-display text-2xl font-medium tracking-tight text-muted sm:text-3xl">
            Engineering <RotatingWord />
          </motion.p>

          <motion.p {...fadeUp(0.24)} className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {profile.headline}
          </motion.p>

          <motion.div {...fadeUp(0.32)} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#experience" className="btn-primary">
              See my work <ArrowRight size={16} />
            </a>
            <a href={profile.resume} download className="btn-ghost">
              <Download size={16} /> Download résumé
            </a>
          </motion.div>

          <motion.div {...fadeUp(0.4)} className="mt-9 flex items-center gap-3">
            <a href={profile.socials.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub">
              <Github size={17} />
            </a>
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn">
              <Linkedin size={17} />
            </a>
            <a href={`mailto:${profile.email}`} className="icon-btn" aria-label="Email">
              <Mail size={17} />
            </a>
            <span className="ml-2 text-sm text-subtle">{profile.location}</span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease, delay: 0.2 }}
          className="mx-auto w-full max-w-lg lg:max-w-none"
        >
          <GraphVisual />
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs text-subtle hover:text-fg lg:flex"
        aria-label="Scroll to About"
      >
        <ArrowDown size={14} className="animate-float" /> Scroll
      </motion.a>
    </section>
  );
}
