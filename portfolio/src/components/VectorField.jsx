import { useEffect, useRef } from "react";
import { token } from "../lib/gsap";

// A field of "embeddings". The pointer acts as a query: its top-k nearest points light up
// and connect to it, like a nearest-neighbour search. Without a pointer, the query drifts
// on its own. Draws one still frame for reduced-motion users and pauses when off screen.
const K = 5;
const COUNT = 110;

function rand(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export default function VectorField({ className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const r = rand(7);
    const pts = Array.from({ length: COUNT }, () => ({
      x: r(), y: r(), vx: (r() - 0.5) * 0.00012, vy: (r() - 0.5) * 0.00012, s: 0.6 + r() * 1.4, glow: 0,
    }));
    let w = 0, h = 0, dpr = 1, raf = 0, visible = true, t = 0;
    const pointer = { x: 0, y: 0, active: false, lastMove: 0 };
    const q = { x: 0.7, y: 0.4 };
    let colors = {};

    const readColors = () => {
      colors = { accent: token("--accent"), accent2: token("--accent2"), line: token("--line"), fg: token("--fg") };
    };
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width; h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce) draw();
    };

    function draw() {
      ctx.clearRect(0, 0, w, h);
      const mobile = w < 640;
      // Query position: the pointer if it moved recently, otherwise a slow Lissajous drift.
      const idle = !pointer.active || performance.now() - pointer.lastMove > 2500;
      const tx = idle ? 0.55 + Math.sin(t * 0.00031) * 0.38 : pointer.x / w;
      const ty = idle ? 0.55 + Math.sin(t * 0.00047 + 1) * 0.35 : pointer.y / h;
      q.x += (tx - q.x) * (reduce ? 1 : 0.08);
      q.y += (ty - q.y) * (reduce ? 1 : 0.08);
      const qx = q.x * w, qy = q.y * h;

      // Faint links between close neighbours.
      const linkDist = mobile ? 70 : 105;
      ctx.lineWidth = 1;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        const ax = a.x * w, ay = a.y * h;
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const dx = ax - b.x * w, dy = ay - b.y * h;
          const d = dx * dx + dy * dy;
          if (d < linkDist * linkDist) {
            ctx.strokeStyle = `rgb(${colors.line} / ${0.12 * (1 - Math.sqrt(d) / linkDist)})`;
            ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(b.x * w, b.y * h); ctx.stroke();
          }
        }
      }

      // Top-k nearest to the query.
      const ranked = pts
        .map((p, i) => ({ i, d: (p.x * w - qx) ** 2 + (p.y * h - qy) ** 2 }))
        .sort((a, b) => a.d - b.d)
        .slice(0, K);
      const top = new Set(ranked.map((x) => x.i));

      ranked.forEach(({ i, d }, rank) => {
        const p = pts[i];
        const px = p.x * w, py = p.y * h;
        const grad = ctx.createLinearGradient(qx, qy, px, py);
        grad.addColorStop(0, `rgb(${colors.accent2} / 0.9)`);
        grad.addColorStop(1, `rgb(${colors.accent} / 0.5)`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4;
        ctx.setLineDash([4, 4]);
        ctx.lineDashOffset = -t * 0.02;
        ctx.beginPath(); ctx.moveTo(qx, qy); ctx.lineTo(px, py); ctx.stroke();
        ctx.setLineDash([]);
        if (!mobile) {
          // A similarity score that falls with distance (illustrative).
          const score = Math.max(0.5, 0.97 - Math.sqrt(d) / 900 - rank * 0.015);
          ctx.font = "10px ui-monospace, SFMono-Regular, Menlo, monospace";
          ctx.fillStyle = `rgb(${colors.fg} / 0.55)`;
          ctx.fillText(score.toFixed(2), px + 8, py - 6);
        }
      });

      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        p.glow += ((top.has(i) ? 1 : 0) - p.glow) * (reduce ? 1 : 0.12);
        const px = p.x * w, py = p.y * h;
        const rad = p.s + p.glow * 2.6;
        if (p.glow > 0.05) {
          ctx.fillStyle = `rgb(${colors.accent} / ${0.18 * p.glow})`;
          ctx.beginPath(); ctx.arc(px, py, rad + 7 * p.glow, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = p.glow > 0.05 ? `rgb(${colors.accent} / ${0.45 + 0.55 * p.glow})` : `rgb(${colors.line} / 0.42)`;
        ctx.beginPath(); ctx.arc(px, py, rad, 0, Math.PI * 2); ctx.fill();
      }

      // The query itself.
      ctx.fillStyle = `rgb(${colors.accent2} / 0.18)`;
      ctx.beginPath(); ctx.arc(qx, qy, 14 + Math.sin(t * 0.004) * 2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = `rgb(${colors.accent2})`;
      ctx.beginPath(); ctx.arc(qx, qy, 4, 0, Math.PI * 2); ctx.fill();
      ctx.font = "11px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.fillStyle = `rgb(${colors.accent2})`;
      // Keep the label inside the canvas, flipping it to the left near the right edge.
      const label = `query · top-${K}`;
      const lw = ctx.measureText(label).width;
      const lx = qx + 14 + lw > w - 6 ? qx - 14 - lw : qx + 14;
      ctx.fillText(label, Math.max(6, lx), Math.min(h - 6, qy + 22));
    }

    const tick = (now) => {
      t = now;
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > 1) p.vx *= -1;
        if (p.y < 0 || p.y > 1) p.vy *= -1;
      }
      draw();
      if (visible && !document.hidden) raf = requestAnimationFrame(tick);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      if (!reduce && visible && !document.hidden) raf = requestAnimationFrame(tick);
    };

    const host = canvas.closest("section") || canvas.parentElement;
    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = e.pointerType === "mouse" || e.pointerType === "pen";
      pointer.lastMove = performance.now();
      if (reduce) draw();
    };
    const onLeave = () => { pointer.active = false; };

    readColors();
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; start(); });
    io.observe(canvas);
    const mo = new MutationObserver(() => { readColors(); if (reduce) draw(); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", start);
    if (reduce) draw(); else start();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect(); mo.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", start);
    };
  }, []);

  return <canvas ref={ref} className={`h-full w-full ${className}`} aria-hidden />;
}
