import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";

// A small animated retrieval graph: a query flows through embeddings, vector search
// and a knowledge graph, gets reranked, and reaches the LLM.
const N = {
  q: { x: 60, y: 210, label: "query" },
  e: { x: 170, y: 112, label: "embed" },
  k: { x: 170, y: 308, label: "entities" },
  v: { x: 300, y: 72, label: "vector search" },
  g: { x: 300, y: 348, label: "knowledge graph" },
  r: { x: 330, y: 210, label: "rerank" },
  l: { x: 455, y: 210, label: "LLM", big: true },
};

const satellites = [
  [250, 395], [345, 400], [380, 330], [230, 360],
  [255, 30], [350, 28], [372, 98],
];

const edges = [
  ["q", "e"], ["q", "k"], ["e", "v"], ["k", "g"], ["v", "r"], ["g", "r"], ["r", "l"], ["e", "r"],
];

const flows = [
  ["q", "e", "v", "r", "l"],
  ["q", "k", "g", "r", "l"],
];

function Pulse({ path, delay }) {
  const xs = path.map((p) => N[p].x);
  const ys = path.map((p) => N[p].y);
  return (
    <motion.circle
      r={3.5}
      className="fill-accent"
      initial={{ cx: xs[0], cy: ys[0], opacity: 0 }}
      animate={{ cx: xs, cy: ys, opacity: [0, 1, 1, 1, 0] }}
      transition={{ duration: 3.2, delay, repeat: Infinity, repeatDelay: 0.8, ease: "easeInOut" }}
      style={{ filter: "drop-shadow(0 0 6px rgb(var(--accent)))" }}
    />
  );
}

export default function GraphVisual() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 120, damping: 18 });

  const onMove = (e) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div className="relative [perspective:1200px]" onPointerMove={onMove} onPointerLeave={onLeave}>
      <div
        className="absolute -inset-10 -z-10 rounded-full opacity-60 blur-3xl"
        style={{ background: "radial-gradient(closest-side, rgb(var(--accent) / 0.25), transparent)" }}
        aria-hidden
      />
      <motion.div style={{ rotateX: rx, rotateY: ry }} className="card overflow-hidden p-4 sm:p-6">
        <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-subtle">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 animate-pulse-dot rounded-full bg-accent" /> hybrid + graph RAG
          </span>
          <span>retrieval.trace</span>
        </div>
        <svg viewBox="0 0 520 420" className="h-auto w-full" role="img" aria-label="Diagram of a retrieval pipeline: a query is embedded, searched in a vector index and a knowledge graph, reranked, and passed to an LLM.">
          <defs>
            <radialGradient id="llmGlow">
              <stop offset="0%" stopColor="rgb(var(--accent))" stopOpacity="0.45" />
              <stop offset="100%" stopColor="rgb(var(--accent))" stopOpacity="0" />
            </radialGradient>
          </defs>

          {satellites.map(([x, y], i) => {
            const hub = y > 210 ? N.g : N.v;
            return (
              <g key={i}>
                <motion.line
                  x1={hub.x} y1={hub.y} x2={x} y2={y}
                  stroke="rgb(var(--line))" strokeOpacity="0.14" strokeDasharray="3 4"
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.9 + i * 0.05 }}
                />
                <motion.circle
                  cx={x} cy={y} r={4} fill="rgb(var(--surface))" stroke="rgb(var(--accent))" strokeOpacity="0.5"
                  initial={{ scale: 0 }} animate={{ scale: 1 }}
                  transition={{ delay: 1 + i * 0.05, type: "spring", stiffness: 300, damping: 18 }}
                />
              </g>
            );
          })}

          {edges.map(([a, b], i) => (
            <motion.line
              key={a + b}
              x1={N[a].x} y1={N[a].y} x2={N[b].x} y2={N[b].y}
              stroke="rgb(var(--accent))"
              strokeOpacity={a === "e" && b === "r" ? 0.18 : 0.38}
              strokeWidth={1.5}
              strokeDasharray={a === "e" && b === "r" ? "4 5" : undefined}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.9, delay: 0.2 + i * 0.08, ease: "easeOut" }}
            />
          ))}

          {!reduce && flows.map((f, i) => <Pulse key={i} path={f} delay={1.6 + i * 1.9} />)}

          <circle cx={N.l.x} cy={N.l.y} r={48} fill="url(#llmGlow)" />

          {Object.entries(N).map(([key, n], i) => (
            <motion.g
              key={key}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15 + i * 0.07, type: "spring", stiffness: 260, damping: 20 }}
              style={{ transformOrigin: `${n.x}px ${n.y}px` }}
            >
              <circle
                cx={n.x} cy={n.y} r={n.big ? 22 : 10}
                fill={n.big ? "rgb(var(--accent))" : "rgb(var(--surface))"}
                stroke="rgb(var(--accent))" strokeWidth={2}
              />
              {n.big ? (
                <text x={n.x} y={n.y + 4} textAnchor="middle" className="fill-accent-fg font-mono text-[11px] font-bold">LLM</text>
              ) : (
                <text
                  x={n.x}
                  y={n.y + (n.y > 210 ? 28 : -18)}
                  textAnchor="middle"
                  className="fill-muted font-mono text-[12px]"
                >
                  {n.label}
                </text>
              )}
            </motion.g>
          ))}
        </svg>
      </motion.div>
    </div>
  );
}
