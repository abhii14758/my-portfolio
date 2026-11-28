import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Github, GraduationCap, Linkedin, Mail } from "lucide-react";
import { profile } from "../data/content";
import { MOTION, TOKENS, gsap, useGSAP, useMagnet } from "../lib/gsap";
import { Words } from "./ui";

const PROMPT = "$ connect --with abhi";

export default function Contact() {
  const root = useRef(null);
  const [copied, setCopied] = useState(false);
  useMagnet(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: { trigger: "[data-ct='card']", start: "top 75%", once: true },
        });
        tl.from("[data-ct='card']", { y: 40, scale: 0.97, autoAlpha: 0, duration: 0.9 })
          .from("[data-ct='prompt']", { text: { value: "" }, duration: 1, ease: "none" }, 0.3)
          .from("[data-w]", { yPercent: 110, duration: 0.9, stagger: 0.05, ease: "power4.out" }, 0.5)
          .to("[data-ct='hot']", { duration: 1.1, scrambleText: { text: "{original}", chars: TOKENS, speed: 0.5 } }, 0.9)
          .from("[data-ct='fade']", { y: 16, autoAlpha: 0, duration: 0.7, stagger: 0.1 }, 1)
          .from("[data-ct='link']", { y: 10, autoAlpha: 0, duration: 0.5, stagger: 0.08 }, 1.3);
        // The glow behind the heading breathes slowly while the card is on screen.
        gsap.to("[data-ct='glow']", {
          scale: 1.15, opacity: 0.85, duration: 3.2, ease: "sine.inOut", yoyo: true, repeat: -1,
          scrollTrigger: { trigger: "[data-ct='card']", start: "top bottom", end: "bottom top", toggleActions: "play pause resume pause" },
        });
      });
    },
    { scope: root }
  );
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (e) {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const links = [
    { href: profile.socials.linkedin, label: "LinkedIn", icon: Linkedin, external: true },
    { href: profile.socials.github, label: "GitHub", icon: Github, external: true },
    { href: profile.socials.scholar, label: "Google Scholar", icon: GraduationCap, external: true },
  ];

  return (
    <section id="contact" ref={root} className="relative overflow-hidden py-16 sm:py-32">
      <div className="grid-bg pointer-events-none absolute inset-0 -z-10 rotate-180" aria-hidden />
      <div className="container-x">
        <div data-ct="card" className="beam rounded-2xl">
          <div className="card relative overflow-hidden px-5 py-14 text-center sm:px-12 sm:py-20">
            <div
              data-ct="glow"
              className="pointer-events-none absolute left-1/2 top-0 h-72 w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-3xl"
              style={{ background: "radial-gradient(closest-side, rgb(var(--accent) / 0.35), transparent)" }}
              aria-hidden
            />
            <p className="relative font-mono text-xs text-subtle" aria-hidden>
              <span data-ct="prompt">{PROMPT}</span>
              <span className="ml-0.5 inline-block animate-pulse-dot text-accent2">_</span>
            </p>
            <span className="eyebrow relative mt-5 justify-center">
              <span className="h-px w-6 bg-accent" aria-hidden /> Contact <span className="h-px w-6 bg-accent" aria-hidden />
            </span>
            <h2 className="relative mx-auto mt-5 max-w-3xl font-display text-[2.1rem] font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              <Words text="Let's build something" />
              <span className="sr-only">intelligent.</span>
              <span aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-top -mb-[0.12em]">
                <span data-w className="inline-block">
                  <span data-ct="hot" className="text-gradient text-shimmer">intelligent</span>.
                </span>
              </span>
            </h2>
            <p data-ct="fade" className="relative mx-auto mt-5 max-w-xl text-base text-muted sm:text-lg">
              Happy to talk about RAG, document intelligence, LLM infrastructure, or an interesting engineering problem you're working on.
            </p>

            <div data-ct="fade" className="relative mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href={`mailto:${profile.email}`} data-magnet className="btn-primary max-w-full px-6 py-3 text-base">
                <Mail size={18} className="shrink-0" />{" "}
                <span className="sm:hidden">Email me</span>
                <span className="hidden truncate sm:inline">{profile.email}</span>
              </a>
              <button type="button" onClick={copy} data-magnet className="btn-ghost px-5 py-3" aria-live="polite">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copied ? "y" : "n"}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.15 }}
                    className="flex items-center gap-2"
                  >
                    {copied ? <Check size={16} className="text-accent" /> : <Copy size={16} />}
                    {copied ? "Copied" : "Copy email"}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>

            <ul className="relative mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm">
              {links.map(({ href, label, icon: Icon, external }) => (
                <li key={label} data-ct="link">
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="group inline-flex items-center gap-2 text-muted transition-colors hover:text-fg"
                  >
                    <Icon size={16} className="text-accent" />
                    {label}
                    {external && <ArrowUpRight size={13} className="opacity-0 transition-all group-hover:-translate-y-0.5 group-hover:opacity-100" />}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
