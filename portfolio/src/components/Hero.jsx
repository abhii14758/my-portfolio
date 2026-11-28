import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { profile, proof } from "../data/content";
import GraphVisual from "./GraphVisual";

const ease = [0.22, 1, 0.36, 1];
const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease, delay },
});

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-28 sm:pt-36">
      <div className="grid-bg pointer-events-none absolute inset-0 -z-10" aria-hidden />
      <div
        className="pointer-events-none absolute -top-48 left-1/3 -z-10 h-[560px] w-[900px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(closest-side, rgb(var(--accent2) / 0.35), transparent)" }}
        aria-hidden
      />

      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-10">
          <div>
            <motion.div {...fadeUp(0)} className="flex flex-wrap items-center gap-3">
              <span className="font-display text-lg font-semibold tracking-tight">{profile.name}</span>
              <span className="h-4 w-px bg-[rgb(var(--line)/0.2)]" aria-hidden />
              <span className="inline-flex items-center gap-2 text-sm text-muted">
                <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-accent" aria-hidden />
                {profile.role} at {profile.company}
              </span>
            </motion.div>

            <h1 className="mt-8 font-display text-[2.4rem] font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.25rem] xl:text-[3.5rem]">
              {profile.headline.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <motion.span
                    className={`block ${i === profile.headline.length - 1 ? "text-gradient" : ""}`}
                    initial={{ y: "105%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.9, ease, delay: 0.1 + i * 0.09 }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p {...fadeUp(0.5)} className="mt-7 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {profile.intro}
            </motion.p>

            <motion.div {...fadeUp(0.6)} className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#work" className="btn-primary">
                See what I've built <ArrowRight size={16} />
              </a>
              <a href={profile.resume} download className="btn-ghost">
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
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease, delay: 0.3 }}
            className="mx-auto w-full max-w-lg lg:max-w-none"
          >
            <GraphVisual />
          </motion.div>
        </div>

        <motion.dl
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.8 } } }}
          className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border hairline bg-[rgb(var(--line)/var(--line-alpha))] lg:grid-cols-4"
        >
          {proof.map((p) => (
            <motion.div
              key={p.label}
              variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }}
              className="flex flex-col-reverse gap-1.5 bg-surface/80 p-5 backdrop-blur"
            >
              <dt className="text-xs leading-snug text-subtle sm:text-sm">{p.label}</dt>
              <dd className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{p.value}</dd>
            </motion.div>
          ))}
        </motion.dl>

        <motion.a
          href="#expertise"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="mx-auto mt-10 hidden w-fit items-center gap-2 text-xs text-subtle hover:text-fg lg:flex"
        >
          <ArrowDown size={14} className="animate-float" /> Scroll to explore
        </motion.a>
      </div>
    </section>
  );
}
