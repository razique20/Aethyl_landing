"use client";

import { useEffect, useRef } from "react";

/** Client regions, pinned by real coordinates on the equirectangular texture. */
const pins: { label: string; lat: number; lon: number; pole?: number }[] = [
  { label: "North America", lat: 40.7, lon: -74.0 },
  { label: "Latin America", lat: -23.5, lon: -46.6 },
  { label: "Europe", lat: 51.5, lon: -0.1 },
  { label: "GCC", lat: 25.2, lon: 55.3, pole: 52 },
  { label: "India", lat: 19.1, lon: 72.9 },
];

/** Seconds for one full turn of the globe. */
const TURN = 70;
/** Longitude shown in the middle on load (and when motion is reduced). */
const START_LON = 25;

/**
 * The hero globe with checkpoint flags on the regions we serve. The texture
 * scrolls as one flat map (twice as wide as it is tall), so each pin moves
 * with exactly the same offset and fades out as it nears the globe's edge.
 */
export default function HeroGlobe() {
  const orbRef = useRef<HTMLDivElement>(null);
  const pinRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const orb = orbRef.current;
    if (!orb) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let visible = true;
    let last = performance.now();
    // Offset as a fraction of the map width (0..1).
    let phase = 0.5 / 2 - (START_LON + 180) / 360;

    const draw = () => {
      const d = orb.clientWidth;
      if (!d) return;
      const w = d * 2;
      const off = (((phase % 1) + 1) % 1) * w;
      orb.style.backgroundPosition = `${off}px 0`;
      pins.forEach((p, i) => {
        const el = pinRefs.current[i];
        if (!el) return;
        const u = (p.lon + 180) / 360;
        const v = (90 - p.lat) / 180;
        let x = (u * w + off) % w;
        if (x > d + w / 4) x -= w; // keep the pin next to its visible copy
        const y = v * d;
        const nx = (x - d / 2) / (d / 2);
        const ny = (y - d / 2) / (d / 2);
        const r = Math.hypot(nx, ny);
        const o = r >= 0.92 ? 0 : Math.min(1, (0.92 - r) / 0.25);
        el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${0.8 + 0.2 * o})`;
        el.style.opacity = String(o);
      });
    };

    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      phase += dt / TURN;
      draw();
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (reduce || raf || !visible || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    draw();
    start();

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(orb);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    const ro = new ResizeObserver(draw);
    ro.observe(orb);

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <figure className="m-0">
      <div className="relative mx-auto w-[88%]" aria-hidden="true">
        <div ref={orbRef} className="orb orb-js" />
        <div className="pointer-events-none absolute inset-0">
          {pins.map((p, i) => (
            <div
              key={p.label}
              ref={(el) => {
                pinRefs.current[i] = el;
              }}
              className="absolute left-0 top-0 opacity-0 will-change-transform"
            >
              {/* The dot sits exactly on the coordinate; the flag rises from it. */}
              <span className="absolute -left-[5px] -top-[5px] block size-[10px] rounded-full bg-lime shadow-[0_0_0_3px_rgba(212,255,63,0.25)]">
                <span className="absolute inset-0 animate-ping rounded-full bg-lime/70 motion-reduce:hidden" />
              </span>
              <span className="absolute bottom-0 left-0 block w-px bg-white/80" style={{ height: p.pole ?? 28 }} />
              <span style={{ bottom: (p.pole ?? 28) - 4 }} className="absolute left-0 flex items-center gap-1.5 whitespace-nowrap rounded-[3px] rounded-bl-none bg-white px-2 py-1 text-[11px] font-semibold leading-none text-ink shadow-[0_6px_18px_-6px_rgba(0,0,0,0.5)] sm:text-[12px]">
                <span className="size-1.5 rounded-[1px] bg-blue" />
                {p.label}
              </span>
            </div>
          ))}
        </div>
      </div>
      <figcaption className="mx-auto mt-6 max-w-sm text-center text-[13px] text-muted-foreground text-balance">
        Serving clients across <span className="font-semibold text-foreground">North America, Latin America, Europe, the GCC and India</span>
      </figcaption>
    </figure>
  );
}
