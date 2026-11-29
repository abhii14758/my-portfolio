import { useEffect, useRef, useState } from "react";
import { caseStudies, profile } from "../data/content";

// An interactive terminal in the intro, in place of the photo.
// It types three commands once it scrolls into view, then takes visitors' own commands.
// The panel stays dark in both themes, like a real terminal.

const PROJ = {
  "azure-retrieval": "retrieval",
  "llm-observability": "observability",
  "parakh-knowledge-graph": "parakh",
  "isro-forecasting": "isro",
};
const INTRO = ["whoami", "cat focus.txt", "ls projects/"];
const CHIPS = ["help", "projects", "stack", "contact", "open azure-retrieval", "clear"];
const ALIAS = { "cat focus.txt": "focus", "ls projects/": "projects", "ls projects": "projects", ls: "projects", "cat stack.txt": "stack" };

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait = (ms) => new Promise((r) => setTimeout(r, reduced() ? 0 : ms));
const short = (id) => caseStudies.find((c) => c.id === id)?.short ?? id;

const G = ({ children }) => <span className="text-[#4ade80]">{children}</span>;
const S = ({ children }) => <span className="text-[#38bdf8]">{children}</span>;
const A = ({ children }) => <span className="text-[#fbbf24]">{children}</span>;
const V = ({ children }) => <span className="text-[#a78bfa]">{children}</span>;
const D = ({ children }) => <span className="text-[#8a98b0]">{children}</span>;
const L = ({ href, children }) => (
  <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="text-[#38bdf8] underline decoration-[#38bdf8]/40 underline-offset-2 hover:decoration-[#38bdf8]">
    {children}
  </a>
);

function Prompt() {
  return (
    <span aria-hidden>
      <G>abhi@portfolio</G>
      <D>:</D>
      <S>~</S>
      <D>$</D>{" "}
    </span>
  );
}

function output(cmd) {
  const key = ALIAS[cmd] || cmd.split(/\s+/)[0];
  switch (key) {
    case "whoami":
      return (
        <>
          <A>{profile.name}</A>
          {`\n${profile.role} · ${profile.company}\n${profile.location}\n2+ years in AI/ML · Silver Touch (now) + ISRO-SAC (1 yr)`}
        </>
      );
    case "focus":
      return profile.focus.map((f, i) => (
        <span key={f}>
          <S>›</S> {f}
          {i < profile.focus.length - 1 ? "\n" : ""}
        </span>
      ));
    case "projects":
      return (
        <>
          <S>azure-retrieval/</S>   <S>llm-observability/</S>
          {"\n"}
          <S>parakh-knowledge-graph/</S>   <S>isro-forecasting/</S>
          {"\n"}
          <D>type: open azure-retrieval</D>
        </>
      );
    case "stack":
      return (
        <>
          <V>retrieval</V>  Azure AI Search · Milvus · Qdrant · rerankers{"\n"}
          <V>graphs</V>     Neo4j · Apache AGE{"\n"}
          <V>observe</V>    Prometheus · Loki · Tempo · Grafana · OTel{"\n"}
          <V>ml</V>         PyTorch · TensorFlow · Python · FastAPI
        </>
      );
    case "contact":
      return (
        <>
          email     <L href={`mailto:${profile.email}`}>{profile.email}</L>
          {"\n"}github    <L href={profile.socials.github}>github.com/abhii14758</L>
          {"\n"}linkedin  <L href={profile.socials.linkedin}>linkedin.com/in/abhi-bhimani</L>
          {"\n"}scholar   <L href={profile.socials.scholar}>Google Scholar profile</L>
        </>
      );
    case "education":
      return profile.facts.join("\n");
    case "resume":
      return (
        <>
          <L href={profile.resume}>download Abhi_Bhimani_Resume.pdf</L>
        </>
      );
    case "help":
      return (
        <>
          <A>commands</A>
          {"\n  whoami       who I am\n  focus        what I work on\n  projects     case studies\n  open <name>  jump to a case study\n  stack        tools I use\n  education    degree and papers\n  resume       download my résumé\n  contact      how to reach me\n  clear        clear the screen"}
        </>
      );
    default:
      return null;
  }
}

export default function Terminal() {
  const [lines, setLines] = useState([]);
  const [typing, setTyping] = useState(null);
  const [ready, setReady] = useState(false);
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  const panel = useRef(null);
  const body = useRef(null);
  const input = useRef(null);
  const hist = useRef({ list: [], i: 0 });
  const nextId = useRef(0);

  const push = (...items) =>
    setLines((ls) => [...ls, ...items.map((content) => ({ id: nextId.current++, ...content }))]);

  function run(raw) {
    const cmd = raw.trim();
    push({ cmd: raw });
    if (!cmd) return;
    const key = ALIAS[cmd] || cmd.split(/\s+/)[0];
    if (key === "clear") return setLines([]);
    if (key === "open" || key === "cd") {
      const name = (cmd.split(/\s+/)[1] || "").replace(/^projects\//, "").replace(/\/$/, "");
      const id = PROJ[name];
      if (!id) return push({ out: `usage: open ${Object.keys(PROJ).join(" | ")}` });
      push({ out: <><G>→</G> opening <A>{short(id)}</A></> });
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth" }), reduced() ? 0 : 350);
      return;
    }
    if (cmd === "sudo hire abhi") return push({ out: <><G>permission granted.</G> run <S>contact</S></> });
    const out = output(cmd);
    if (out) return push({ out });
    push({ out: <><span className="text-[#fb7185]">command not found:</span> {key}. try <S>help</S></> });
  }

  // Type the opening commands once the panel is on screen.
  useEffect(() => {
    let cancelled = false;
    const el = panel.current;
    const start = async () => {
      push({ out: <D>Last login: from your browser · type help</D> });
      for (const cmd of INTRO) {
        if (!reduced()) {
          for (let i = 1; i <= cmd.length; i++) {
            if (cancelled) return;
            setTyping(cmd.slice(0, i));
            await wait(45 + Math.random() * 45);
          }
          await wait(250);
        }
        if (cancelled) return;
        setTyping(null);
        run(cmd);
        await wait(450);
      }
      if (!cancelled) setReady(true);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          io.disconnect();
          start();
        }
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const b = body.current;
    if (b) b.scrollTop = b.scrollHeight;
  }, [lines, typing, ready]);

  function onKey(e) {
    const h = hist.current;
    if (e.key === "Enter") {
      if (value.trim()) h.list.push(value);
      h.i = h.list.length;
      run(value);
      setValue("");
    } else if (e.key === "ArrowUp" && h.list.length) {
      e.preventDefault();
      h.i = Math.max(0, h.i - 1);
      setValue(h.list[h.i]);
    } else if (e.key === "ArrowDown" && h.list.length) {
      e.preventDefault();
      h.i = Math.min(h.list.length, h.i + 1);
      setValue(h.list[h.i] ?? "");
    }
  }

  function chip(cmd) {
    if (!ready) return;
    run(cmd);
  }

  return (
    <div
      ref={panel}
      className="flex h-[380px] w-full flex-col overflow-hidden rounded-2xl border border-[#94a3b8]/20 bg-[#0b1120] font-mono text-[12.5px] leading-[1.6] text-[#e2e8f0] shadow-[0_24px_60px_-28px_rgba(2,8,23,0.7)] dark:bg-[#070b15] sm:h-[420px] sm:text-[13px]"
    >
      <div className="flex flex-none items-center gap-2 border-b border-[#94a3b8]/15 bg-[#131a2b] px-3.5 py-2.5 text-xs text-[#8a98b0] dark:bg-[#0f1524]">
        <span className="flex gap-1.5" aria-hidden>
          <i className="block h-2.5 w-2.5 rounded-full bg-[#f87171]" />
          <i className="block h-2.5 w-2.5 rounded-full bg-[#fbbf24]" />
          <i className="block h-2.5 w-2.5 rounded-full bg-[#4ade80]" />
        </span>
        <span>abhi@portfolio: ~</span>
        <span className="ml-auto flex items-center gap-1.5">
          <span className="relative flex h-1.5 w-1.5" aria-hidden>
            <span className="ping-ring absolute inset-0 rounded-full bg-[#4ade80]" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-[#4ade80]" />
          </span>
          zsh
        </span>
      </div>

      <div
        ref={body}
        role="log"
        aria-label="Terminal"
        onClick={() => {
          if (ready && window.matchMedia("(hover: hover)").matches) input.current?.focus({ preventScroll: true });
        }}
        className="term-scroll min-h-0 flex-1 cursor-text overflow-y-auto whitespace-pre-wrap break-words px-4 py-3.5"
      >
        {lines.map((l) =>
          "cmd" in l ? (
            <div key={l.id} className="min-h-[1.6em]">
              <Prompt />
              <span className="sr-only">$ </span>
              {l.cmd}
            </div>
          ) : (
            <div key={l.id} className="min-h-[1.6em]">{l.out}</div>
          )
        )}
        {typing !== null && (
          <div className="min-h-[1.6em]" aria-hidden>
            <Prompt />
            {typing}
            <span className="ml-px inline-block h-[1.1em] w-[0.6em] animate-[blink_1s_steps(1)_infinite] bg-[#38bdf8] align-[-2px]" />
          </div>
        )}
        {ready && (
          <div className="flex min-h-[1.6em] items-baseline">
            <Prompt />
            {/* A blinking block waits at the prompt until someone clicks in. */}
            {!focused && !value && (
              <span aria-hidden className="caret-blink pointer-events-none inline-block h-[1.1em] w-[0.6em] flex-none translate-y-[2px] bg-[#38bdf8]/80" />
            )}
            <input
              ref={input}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKey}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              aria-label="Type a terminal command, for example help"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              className="min-w-0 flex-1 border-0 bg-transparent p-0 text-[#e2e8f0] caret-[#38bdf8] outline-none focus-visible:outline-none"
            />
          </div>
        )}
      </div>

      <div className="flex flex-none flex-wrap gap-1.5 border-t border-[#94a3b8]/15 bg-[#131a2b] px-3.5 py-2.5 dark:bg-[#0f1524]">
        {CHIPS.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => chip(c)}
            disabled={!ready}
            className="rounded-full border border-[#38bdf8]/30 bg-[#38bdf8]/[0.08] px-2.5 py-1.5 text-xs leading-none text-[#e2e8f0] transition-colors hover:bg-[#38bdf8]/20 disabled:opacity-50"
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
