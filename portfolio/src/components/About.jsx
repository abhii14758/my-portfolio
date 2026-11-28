import { motion } from "framer-motion";
import { MapPin, Briefcase, GraduationCap } from "lucide-react";
import { education, marquee, profile, stats } from "../data/content";
import { Reveal, Section, SectionHeader, item, stagger } from "./ui";
import portrait from "../assets/abhi.webp";

export default function About() {
  return (
    <Section id="about">
      <SectionHeader eyebrow="About" title="From research models to production AI." />

      <div className="grid gap-12 lg:grid-cols-[minmax(0,340px)_1fr] lg:gap-16">
        <Reveal className="mx-auto w-full max-w-[340px]">
          <div className="group relative">
            <div
              className="absolute -inset-3 -z-10 rounded-[2rem] opacity-70 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
              style={{ background: "linear-gradient(140deg, rgb(var(--accent) / 0.35), rgb(var(--accent2) / 0.3))" }}
              aria-hidden
            />
            <div className="overflow-hidden rounded-[1.75rem] border hairline">
              <img
                src={portrait}
                alt="Portrait of Abhi Bhimani"
                width="720"
                height="900"
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div className="card absolute -bottom-5 left-5 right-5 flex flex-col gap-1.5 px-4 py-3 text-xs text-muted shadow-xl">
              <span className="flex items-center gap-2"><Briefcase size={13} className="text-accent" /> {profile.role}, {profile.company}</span>
              <span className="flex items-center gap-2"><MapPin size={13} className="text-accent" /> {profile.location}</span>
              <span className="flex items-center gap-2"><GraduationCap size={13} className="text-accent" /> {education.degree}, CHARUSAT</span>
            </div>
          </div>
        </Reveal>

        <div className="pt-6 lg:pt-0">
          <div className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
            {profile.summary.map((p, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <p className={i === 0 ? "text-fg" : ""}>{p}</p>
              </Reveal>
            ))}
          </div>

          <motion.dl
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border hairline bg-[rgb(var(--line)/var(--line-alpha))] sm:grid-cols-4"
          >
            {stats.map((s) => (
              <motion.div key={s.label} variants={item} className="flex flex-col-reverse gap-2 bg-surface p-5">
                <dt className="text-xs leading-snug text-subtle">{s.label}</dt>
                <dd className="font-display text-3xl font-semibold tracking-tight text-fg">{s.value}</dd>
              </motion.div>
            ))}
          </motion.dl>
        </div>
      </div>

      <div className="relative mt-24 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]" aria-label="Technologies I work with">
        <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
          {[...marquee, ...marquee].map((t, i) => (
            <span key={i} className="chip whitespace-nowrap px-4 py-2 text-sm" aria-hidden={i >= marquee.length}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </Section>
  );
}
