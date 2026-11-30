"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

/**
 * The brand's lime square as a cursor companion (mouse and trackpad only).
 * It trails the pointer, opens into a hollow frame over links and buttons,
 * and squashes on click. The native cursor stays, so nothing is hidden.
 */
export default function CursorMark() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const x = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3" });
    let shown = false;
    let hovering = false;

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      if (!shown) {
        shown = true;
        gsap.set(el, { x: e.clientX, y: e.clientY });
        gsap.to(el, { opacity: 1, duration: 0.3 });
      }
      x(e.clientX);
      y(e.clientY);
      const target = e.target instanceof Element ? e.target.closest("a, button, [role=button], summary, label") : null;
      if (!!target !== hovering) {
        hovering = !!target;
        el.dataset.hover = hovering ? "true" : "false";
        gsap.to(el, { scale: hovering ? 4 : 1, rotate: hovering ? 45 : 0, duration: 0.5, ease: "expo.out" });
      }
    };
    const down = () => gsap.to(el, { scaleX: hovering ? 3.2 : 1.6, scaleY: hovering ? 3.2 : 0.6, duration: 0.15 });
    const up = () => gsap.to(el, { scale: hovering ? 4 : 1, duration: 0.6, ease: "elastic.out(1, 0.4)" });
    const leave = () => {
      shown = false;
      gsap.to(el, { opacity: 0, duration: 0.3 });
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("pointerleave", leave);
      gsap.killTweensOf(el);
    };
  }, []);

  return <div ref={ref} aria-hidden="true" className="cursor-mark" />;
}
