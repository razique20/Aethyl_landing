"use client";

import { useEffect, useState } from "react";

const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/aethyl",
    path: "M4.98 3.5A2.5 2.5 0 1 1 0 3.5a2.5 2.5 0 0 1 4.98 0ZM.4 8h4.2v13H.4V8Zm7.2 0h4v1.8h.06c.56-1 1.93-2.1 3.98-2.1 4.25 0 5.04 2.7 5.04 6.2V21h-4.2v-6.3c0-1.5-.03-3.4-2.1-3.4-2.1 0-2.42 1.6-2.42 3.3V21H7.6V8Z",
  },
  {
    label: "X",
    href: "https://x.com/aethylglobal",
    path: "M17.75 2h3.07l-6.7 7.66L22 22h-6.17l-4.83-6.32L5.47 22H2.4l7.17-8.2L2 2h6.33l4.37 5.77L17.75 2Zm-1.08 18.2h1.7L7.4 3.7H5.58L16.67 20.2Z",
  },
];

/**
 * Desktop only (xl and up): thin vertical rails on the page edges, as in the
 * reference layout. "Scroll to top" on the left once the visitor has scrolled,
 * "Follow us" with social links on the right.
 */
export default function SideRails() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-hidden={!scrolled}
        tabIndex={scrolled ? 0 : -1}
        className={`fixed left-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 text-[11px] font-medium text-muted-foreground mix-blend-difference transition-opacity duration-500 hover:text-foreground xl:flex ${
          scrolled ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <span className="[writing-mode:vertical-rl] rotate-180 text-white/70">Scroll to top</span>
        <span aria-hidden="true" className="h-12 w-px bg-white/50" />
      </button>

      <div className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 mix-blend-difference xl:flex">
        {socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Aethyl Global on ${s.label}`}
            className="text-white/70 transition-colors hover:text-white"
          >
            <svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor" aria-hidden="true">
              <path d={s.path} />
            </svg>
          </a>
        ))}
        <span aria-hidden="true" className="h-8 w-px bg-white/50" />
        <span className="[writing-mode:vertical-rl] rotate-180 text-[11px] font-medium text-white/70">Follow us</span>
      </div>
    </>
  );
}
