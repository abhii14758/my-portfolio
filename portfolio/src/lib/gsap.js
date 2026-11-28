import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { TextPlugin } from "gsap/TextPlugin";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, ScrambleTextPlugin, TextPlugin, useGSAP);

// Phones resize the viewport as the address bar shows and hides; don't recalculate every trigger for that.
ScrollTrigger.config({ ignoreMobileResize: true });

export const REDUCE = "(prefers-reduced-motion: reduce)";
export const MOTION = "(prefers-reduced-motion: no-preference)";
/** Motion allowed and a mouse or trackpad: hover-only effects. */
export const FINE = `${MOTION} and (pointer: fine)`;
export const TOKENS = "01<>/{}[]#=+*";
export const DIGITS = "0123456789";

/** Reads a theme colour token ("r g b") from the root element. */
export function token(name) {
  if (typeof document === "undefined") return "0 0 0";
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || "0 0 0";
}

/** Pulls [data-magnet] elements inside scope a few pixels toward the pointer (mouse only). */
export function useMagnet(scope) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(FINE, () => {
        const offs = gsap.utils.toArray("[data-magnet]", scope.current).map((el) => {
          const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
          const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
          const move = (e) => {
            const r = el.getBoundingClientRect();
            xTo((e.clientX - r.left - r.width / 2) * 0.25);
            yTo((e.clientY - r.top - r.height / 2) * 0.35);
          };
          const leave = () => { xTo(0); yTo(0); };
          el.addEventListener("pointermove", move);
          el.addEventListener("pointerleave", leave);
          return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
        });
        return () => offs.forEach((f) => f());
      });
    },
    { scope }
  );
}

/** Tilts [data-tilt] cards inside scope toward the pointer in 3D (mouse only). */
export function useTilt(scope, max = 6) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(FINE, () => {
        const offs = gsap.utils.toArray("[data-tilt]", scope.current).map((el) => {
          gsap.set(el, { transformPerspective: 900 });
          const rx = gsap.quickTo(el, "rotationX", { duration: 0.6, ease: "power3" });
          const ry = gsap.quickTo(el, "rotationY", { duration: 0.6, ease: "power3" });
          const move = (e) => {
            const r = el.getBoundingClientRect();
            ry(((e.clientX - r.left) / r.width - 0.5) * 2 * max);
            rx(-((e.clientY - r.top) / r.height - 0.5) * 2 * max);
          };
          const leave = () => { rx(0); ry(0); };
          el.addEventListener("pointermove", move);
          el.addEventListener("pointerleave", leave);
          return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
        });
        return () => offs.forEach((f) => f());
      });
    },
    { scope }
  );
}

export { gsap, ScrollTrigger, useGSAP };
