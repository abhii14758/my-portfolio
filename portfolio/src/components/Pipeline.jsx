import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

/**
 * Animated architecture diagram. Steps light up in order while the diagram is on
 * screen; hovering or focusing a step pins it. Reduced-motion users see every step
 * at full strength with no cycling.
 */
export default function Pipeline({ pipeline }) {
  const { steps, inputs, title } = pipeline;
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-20% 0px -20% 0px" });
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(null);

  useEffect(() => {
    if (reduce || !inView || pinned !== null) return;
    const t = setInterval(() => setActive((a) => (a + 1) % steps.length), 1900);
    return () => clearInterval(t);
  }, [reduce, inView, pinned, steps.length]);

  const current = pinned ?? active;

  return (
    <div ref={ref} className="card overflow-hidden">
      <div className="flex items-center justify-between border-b hairline px-5 py-3 font-mono text-[11px] text-subtle">
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
          <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
          <span className="h-2 w-2 rounded-full bg-[#28c840]" />
          <span className="ml-2">{title}</span>
        </span>
        <span className="hidden sm:inline">hover a step</span>
      </div>

      <div className="p-5 sm:p-6">
        {inputs && (
          <div className="mb-4 flex flex-wrap gap-2 pl-11">
            {inputs.map((i) => (
              <span key={i} className="rounded-md border border-dashed border-accent/40 bg-accent/5 px-2.5 py-1 font-mono text-[11px] text-accent">
                {i}
              </span>
            ))}
          </div>
        )}

        <ol className="relative">
          {steps.map((s, i) => {
            const on = reduce || i === current;
            const done = !reduce && i < current;
            const last = i === steps.length - 1;
            return (
              <li
                key={s.label}
                className="relative flex gap-4 pb-4 last:pb-0"
                onMouseEnter={() => setPinned(i)}
                onMouseLeave={() => setPinned(null)}
              >
                {!last && (
                  <span className="absolute left-[15px] top-8 h-[calc(100%-1.5rem)] w-px bg-[rgb(var(--line)/0.12)]" aria-hidden>
                    <motion.span
                      className="block h-full w-full origin-top bg-accent"
                      initial={false}
                      animate={{ scaleY: done || reduce ? 1 : on ? 0.5 : 0 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                    />
                    {on && !reduce && (
                      <span key={current} className="flow-down absolute -left-[2px] h-[5px] w-[5px] rounded-full bg-accent shadow-[0_0_8px_rgb(var(--accent))]" />
                    )}
                  </span>
                )}
                <button
                  type="button"
                  onFocus={() => setPinned(i)}
                  onBlur={() => setPinned(null)}
                  className="relative z-10 mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border font-mono text-[11px] transition-all duration-300"
                  style={{
                    borderColor: on || done ? "rgb(var(--accent))" : "rgb(var(--line) / 0.16)",
                    background: on ? "rgb(var(--accent))" : "rgb(var(--surface))",
                    color: on ? "rgb(var(--accent-fg))" : done ? "rgb(var(--accent))" : "rgb(var(--subtle))",
                    boxShadow: on && !reduce ? "0 0 0 6px rgb(var(--accent) / 0.15)" : "none",
                  }}
                  aria-label={`${s.label}: ${s.tool}. ${s.detail}`}
                >
                  {on && !reduce && <span className="ping-ring pointer-events-none absolute inset-0 rounded-full border border-accent" aria-hidden />}
                  {String(i + 1).padStart(2, "0")}
                </button>
                <div className={`min-w-0 flex-1 rounded-xl border px-4 py-3 transition-all duration-300 ${on ? "border-accent/30 bg-accent/[0.06]" : "border-transparent"}`}>
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <span className={`font-display font-semibold transition-colors ${on || done ? "text-fg" : "text-muted"}`}>{s.label}</span>
                    <span className="font-mono text-xs text-accent">{s.tool}</span>
                  </div>
                  <p className={`mt-1 text-sm leading-relaxed transition-colors ${on ? "text-muted" : "text-subtle"}`}>{s.detail}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
