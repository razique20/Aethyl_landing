"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { SectionLabel, buttonVariants } from "@/components/ui";
import { AUDIT_CTA } from "@/lib/site";

/**
 * 26-second brand film. Muted, looping and inline; it only loads and plays
 * while on screen, and waits for a tap when the visitor prefers less motion.
 */
export default function BrandFilm() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [load, setLoad] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLoad(true);
          if (!reduce) v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { rootMargin: "200px 0px", threshold: 0.25 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    setLoad(true);
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <section aria-labelledby="film-title" className="theme-dark satin-dark py-12 sm:py-24">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <SectionLabel>Aethyl in 26 seconds</SectionLabel>
            <h2 id="film-title" data-split className="font-display mt-3 text-[28px] leading-[1.12] text-balance sm:text-[40px]">
              One team for software, marketing, <em>accounting and tax.</em>
            </h2>
          </div>
          <Link href={`${AUDIT_CTA.href}?from=home-film`} className={buttonVariants({ variant: "audit", className: "self-start sm:self-auto" })}>
            {AUDIT_CTA.label}
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>

        <div className="relative mt-8 overflow-hidden rounded-2xl ring-1 ring-white/10 shadow-[0_40px_120px_-40px_rgba(27,52,192,0.7)] sm:mt-10 sm:rounded-3xl">
          <video
            ref={ref}
            className="block aspect-video w-full bg-ink"
            poster="/video/aethyl-film-poster.jpg"
            muted
            loop
            playsInline
            preload={load ? "auto" : "none"}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            aria-label="Aethyl brand film: four services, one partner, clients across five regions"
          >
            {load && <source src="/video/aethyl-film.webm" type="video/webm" />}
            {load && <source src="/video/aethyl-film.mp4" type="video/mp4" />}
          </video>
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? "Pause video" : "Play video"}
            className="absolute bottom-3 right-3 flex size-10 items-center justify-center rounded-full bg-white/90 text-ink backdrop-blur transition-transform hover:scale-105 sm:bottom-5 sm:right-5 sm:size-12"
          >
            {playing ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4 translate-x-px" aria-hidden="true" />}
          </button>
        </div>
      </div>
    </section>
  );
}
