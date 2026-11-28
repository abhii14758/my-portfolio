import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Phone } from "lucide-react";
import { profile } from "../data/content";
import { Reveal } from "./ui";

export default function Contact() {
  const [copied, setCopied] = useState(false);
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
    { href: profile.phoneHref, label: profile.phone, icon: Phone },
  ];

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      <div className="grid-bg pointer-events-none absolute inset-0 -z-10 rotate-180" aria-hidden />
      <div className="container-x">
        <Reveal>
          <div className="card relative overflow-hidden px-6 py-14 text-center sm:px-12 sm:py-20">
            <div
              className="pointer-events-none absolute left-1/2 top-0 h-72 w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-3xl"
              style={{ background: "radial-gradient(closest-side, rgb(var(--accent) / 0.35), transparent)" }}
              aria-hidden
            />
            <span className="eyebrow relative justify-center">
              <span className="h-px w-6 bg-accent" aria-hidden /> Contact <span className="h-px w-6 bg-accent" aria-hidden />
            </span>
            <h2 className="relative mx-auto mt-5 max-w-3xl font-display text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
              Let's build something <span className="text-gradient">intelligent</span>.
            </h2>
            <p className="relative mx-auto mt-5 max-w-xl text-base text-muted sm:text-lg">
              Happy to talk about RAG, document intelligence, LLM infrastructure, or an interesting engineering problem you're working on.
            </p>

            <div className="relative mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href={`mailto:${profile.email}`} className="btn-primary px-6 py-3 text-base">
                <Mail size={18} /> {profile.email}
              </a>
              <button type="button" onClick={copy} className="btn-ghost px-5 py-3" aria-live="polite">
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
                <li key={label}>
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
        </Reveal>
      </div>
    </section>
  );
}
