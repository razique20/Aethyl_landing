"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Site-wide GSAP layer. Pages opt in with data attributes, so the markup stays
 * in server components and everything still reads without JavaScript:
 *
 *   data-split          words rise out of a mask when scrolled into view
 *   data-split="load"   same, played on page load (hero headline)
 *   data-scrub-text     words fill from faint to full as you scroll past
 *   data-parallax="-12" yPercent drift while the element crosses the screen
 *   data-marquee        infinite track whose speed and skew follow scroll velocity
 *   data-magnetic       button leans toward the cursor (fine pointers)
 *   data-tilt           card tilts in 3D under the cursor (fine pointers)
 *   data-rail-focus     swipe rail: the card in focus scales up (phones)
 *   data-steps          list whose items light up as they pass mid-screen
 *   data-hero-out       drifts up and fades as the hero scrolls away
 *   data-hscroll        pinned section whose [data-hscroll-track] slides sideways
 *                       as you scroll, snapping to each [data-hscroll-panel]
 *   data-pin-steps      (desktop) holds the section while [data-steps] light up
 *                       one by one
 *   data-scroll-progress  bar that fills with page scroll
 *
 * Reduced motion: text is shown as-is and nothing moves.
 */
export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const cleanups: (() => void)[] = [];

    const ctx = gsap.context(() => {
      // ---- word splits ----
      document.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
        const words = splitWords(el, "split-word");
        el.setAttribute("data-split-ready", "");
        if (reduced) return;
        const inners = words.map((w) => w.firstElementChild as HTMLElement);
        const onLoad = el.dataset.split === "load";
        gsap.fromTo(
          inners,
          { yPercent: 115, rotate: 4 },
          {
            yPercent: 0,
            rotate: 0,
            duration: 1.1,
            ease: "expo.out",
            stagger: 0.045,
            delay: onLoad ? 0.1 : 0,
            scrollTrigger: onLoad ? undefined : { trigger: el, start: "top 88%", once: true },
          }
        );
      });

      document.querySelectorAll<HTMLElement>("[data-scrub-text]").forEach((el) => {
        const words = splitWords(el, "scrub-word");
        el.setAttribute("data-split-ready", "");
        if (reduced) return;
        gsap.fromTo(
          words,
          { opacity: 0.14 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.1,
            scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 50%", scrub: 0.6 },
          }
        );
      });

      if (reduced) return;

      // ---- parallax ----
      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        const amount = Number(el.dataset.parallax) || -10;
        gsap.fromTo(
          el,
          { yPercent: -amount },
          {
            yPercent: amount,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      });

      // ---- hero scroll-out ----
      document.querySelectorAll<HTMLElement>("[data-hero-out]").forEach((el) => {
        gsap.to(el, {
          yPercent: -14,
          opacity: 0.25,
          ease: "none",
          scrollTrigger: { trigger: el.closest("section") ?? el, start: "top top", end: "bottom top", scrub: true },
        });
      });

      // ---- velocity marquee ----
      document.querySelectorAll<HTMLElement>("[data-marquee]").forEach((track) => {
        track.classList.add("is-gsap");
        const loop = gsap.to(track, { xPercent: -50, duration: 60, ease: "none", repeat: -1 });
        const skew = gsap.quickTo(track, "skewX", { duration: 0.5, ease: "power3" });
        let direction = 1;
        ScrollTrigger.create({
          trigger: track,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const v = self.getVelocity();
            if (Math.abs(v) > 40) direction = v > 0 ? 1 : -1;
            const boost = Math.min(Math.abs(v) / 120, 14);
            gsap.to(loop, { timeScale: direction * (1 + boost), duration: 0.2, overwrite: true });
            gsap.to(loop, { timeScale: direction, duration: 1.4, delay: 0.25, ease: "power2.out" });
            skew(gsap.utils.clamp(-10, 10, v / -220));
          },
          onLeave: () => skew(0),
          onLeaveBack: () => skew(0),
        });
        const settle = () => skew(0);
        ScrollTrigger.addEventListener("scrollEnd", settle);
        cleanups.push(() => ScrollTrigger.removeEventListener("scrollEnd", settle));
      });

      const lg = window.matchMedia("(min-width: 1024px)").matches;

      // ---- page scroll progress ----
      document.querySelectorAll<HTMLElement>("[data-scroll-progress]").forEach((bar) => {
        gsap.fromTo(
          bar,
          { scaleX: 0 },
          { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } }
        );
      });

      // ---- pinned horizontal tour (services) ----
      document.querySelectorAll<HTMLElement>("[data-hscroll]").forEach((section) => {
        const track = section.querySelector<HTMLElement>("[data-hscroll-track]");
        if (!track) return;
        const panels = Array.from(track.querySelectorAll<HTMLElement>("[data-hscroll-panel]"));
        const tabs = Array.from(section.querySelectorAll<HTMLElement>("[data-hscroll-tab]"));
        const bar = section.querySelector<HTMLElement>("[data-hscroll-progress]");
        // GSAP moves the track now, so turn off the native rail. Set inline so
        // no utility class or stale stylesheet can leave it clipping.
        track.classList.add("is-pinned");
        track.style.overflow = "visible";
        track.style.scrollSnapType = "none";
        track.scrollLeft = 0;
        cleanups.push(() => {
          track.classList.remove("is-pinned");
          track.style.overflow = "";
          track.style.scrollSnapType = "";
        });

        const distance = () => Math.max(0, track.scrollWidth - track.clientWidth);
        // Scroll fraction at which each panel lines up with the track's left padding.
        const stops = () => {
          const d = distance() || 1;
          const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
          return panels.map((p) => Math.min(1, Math.max(0, (p.offsetLeft - pad) / d)));
        };
        let current = -1;
        const setActive = (progress: number) => {
          const s = stops();
          let idx = 0;
          s.forEach((v, i) => {
            if (progress >= v - 0.04) idx = i;
          });
          if (idx === current) return;
          current = idx;
          // The closing "not sure" panel has no tab, so no tab is current there.
          tabs.forEach((t, i) => t.setAttribute("aria-current", String(i === idx)));
        };

        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance() * 1.1}`,
            pin: true,
            scrub: 0.7,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            snap: {
              snapTo: (v: number) => {
                const s = stops();
                return s.reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a), s[0]);
              },
              duration: { min: 0.25, max: 0.7 },
              delay: 0.08,
              ease: "power2.inOut",
              // Snap to where the visitor stopped, not where a flick would carry them.
              inertia: false,
            },
            onUpdate: (self) => {
              if (bar) bar.style.transform = `scaleX(${self.progress})`;
              setActive(self.progress);
            },
          },
        });
        setActive(0);

        // Tabs jump to their panel inside the pinned range.
        tabs.forEach((tab) => {
          const go = (e: Event) => {
            e.preventDefault();
            const st = tween.scrollTrigger;
            if (!st) return;
            const i = Number(tab.dataset.hscrollTab);
            const y = st.start + stops()[i] * (st.end - st.start);
            window.scrollTo({ top: y + 2, behavior: "smooth" });
          };
          tab.addEventListener("click", go);
          cleanups.push(() => tab.removeEventListener("click", go));
        });

        // Inside the tour: numbers drift, list items slide in as each panel arrives.
        panels.forEach((panel, i) => {
          const num = panel.querySelector("[data-hs-num]");
          if (num) {
            gsap.fromTo(
              num,
              { xPercent: 30 },
              {
                xPercent: -20,
                ease: "none",
                scrollTrigger: { trigger: panel, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
              }
            );
          }
          const items = panel.querySelectorAll("[data-hs-item]");
          // The first panel is on screen from the start, so it needs no entrance.
          if (i > 0 && items.length) {
            gsap.from(items, {
              x: 40,
              opacity: 0,
              duration: 0.7,
              ease: "power3.out",
              stagger: 0.07,
              scrollTrigger: { trigger: panel, containerAnimation: tween, start: "left 75%", toggleActions: "play none none reverse" },
            });
          }
        });
      });

      // ---- lighting steps ----
      document.querySelectorAll<HTMLElement>("[data-steps]").forEach((list) => {
        const items = Array.from(list.children) as HTMLElement[];
        const line = list.parentElement?.querySelector<HTMLElement>("[data-steps-line]");
        const section = list.closest<HTMLElement>("[data-pin-steps]");

        // Desktop: hold the section and step through one item at a time.
        if (lg && section) {
          list.classList.add("is-pinned");
          const n = items.length;
          const activate = (progress: number) => {
            const idx = Math.round(progress * (n - 1));
            items.forEach((it, i) => {
              it.classList.toggle("is-active", i <= idx);
              it.classList.toggle("is-current", i === idx);
            });
          };
          ScrollTrigger.create({
            trigger: section,
            start: () => (section.offsetHeight > window.innerHeight ? "bottom bottom" : "center center"),
            end: () => `+=${window.innerHeight * 0.55 * n}`,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            snap: { snapTo: 1 / (n - 1), duration: { min: 0.2, max: 0.5 }, delay: 0.08, ease: "power2.inOut", inertia: false },
            onUpdate: (self) => {
              activate(self.progress);
              if (line) line.style.transform = `scaleY(${self.progress})`;
            },
          });
          if (line) gsap.set(line, { scaleY: 0, transformOrigin: "top" });
          activate(0);
          return;
        }

        if (line) {
          gsap.fromTo(
            line,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              transformOrigin: "top",
              scrollTrigger: { trigger: list, start: "top 60%", end: "bottom 60%", scrub: 0.4 },
            }
          );
        }
        items.forEach((item) => {
          ScrollTrigger.create({
            trigger: item,
            start: "top 62%",
            end: "bottom 38%",
            toggleClass: "is-active",
          });
        });
      });

      // ---- phone rails: focus the card nearest the left edge ----
      if (!lg) {
        document.querySelectorAll<HTMLElement>("[data-rail-focus]").forEach((rail) => {
          const cards = Array.from(rail.children) as HTMLElement[];
          const update = () => {
            const left = rail.getBoundingClientRect().left + 16;
            cards.forEach((c) => {
              const d = Math.abs(c.getBoundingClientRect().left - left) / c.offsetWidth;
              const f = Math.min(d, 1);
              c.style.scale = String(1 - f * 0.06);
              c.style.filter = `brightness(${1 - f * 0.25})`;
            });
          };
          rail.addEventListener("scroll", update, { passive: true });
          update();
          cleanups.push(() => {
            rail.removeEventListener("scroll", update);
            cards.forEach((c) => {
              c.style.scale = "";
              c.style.filter = "";
            });
          });
        });
      }

      if (!fine) return;

      // ---- magnetic buttons ----
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
        const x = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
        const y = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          x((e.clientX - (r.left + r.width / 2)) * 0.3);
          y((e.clientY - (r.top + r.height / 2)) * 0.4);
        };
        const leave = () => {
          gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.35)" });
        };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        });
      });

      // ---- 3D tilt cards ----
      document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
        gsap.set(el, { transformPerspective: 1000 });
        const rx = gsap.quickTo(el, "rotationX", { duration: 0.6, ease: "power3" });
        const ry = gsap.quickTo(el, "rotationY", { duration: 0.6, ease: "power3" });
        const enter = () => {
          // The scroll-reveal transition would make the tilt lag; drop it once shown.
          if (el.hasAttribute("data-shown") || !el.hasAttribute("data-reveal")) el.style.transition = "none";
        };
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          ry((px - 0.5) * 8);
          rx((0.5 - py) * 6);
          el.style.setProperty("--mx", `${px * 100}%`);
          el.style.setProperty("--my", `${py * 100}%`);
        };
        const leave = () => {
          rx(0);
          ry(0);
        };
        el.addEventListener("pointerenter", enter);
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          el.removeEventListener("pointerenter", enter);
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        });
      });
    });

    ScrollTrigger.sort();
    ScrollTrigger.refresh();

    // Fonts and images shift layout; re-measure once they settle.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh).catch(() => {});

    return () => {
      window.removeEventListener("load", refresh);
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, [pathname]);

  return null;
}

/**
 * Wraps each word of an element's text in a span (with an inner span for
 * masked reveals), leaving child elements such as the lime mark in place.
 * Runs once per element; later calls return the existing words.
 */
function splitWords(el: HTMLElement, cls: string): HTMLElement[] {
  if (el.dataset.splitDone) return Array.from(el.querySelectorAll<HTMLElement>(`.${cls}`));
  el.dataset.splitDone = "1";
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const texts: Text[] = [];
  while (walker.nextNode()) texts.push(walker.currentNode as Text);
  const out: HTMLElement[] = [];
  for (const node of texts) {
    const parts = (node.nodeValue ?? "").split(/(\s+)/);
    if (parts.every((p) => !p.trim())) continue;
    const frag = document.createDocumentFragment();
    for (const part of parts) {
      if (!part) continue;
      if (!part.trim()) {
        frag.appendChild(document.createTextNode(part));
        continue;
      }
      const word = document.createElement("span");
      word.className = cls;
      const inner = document.createElement("span");
      inner.textContent = part;
      word.appendChild(inner);
      frag.appendChild(word);
      out.push(word);
    }
    node.parentNode?.replaceChild(frag, node);
  }
  return out;
}
