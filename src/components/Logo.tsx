import Image from "next/image";
import Link from "next/link";
import mark from "../../public/logo-mark-transparent.png";
import logoInk from "../../public/logo-aethyl-ink.png";
import logoLight from "../../public/logo-aethyl-light.png";

/**
 * The Aethyl wordmark (lowercase "aethyl" + lime block), from the brand PNG.
 * `ink` is for light surfaces, `light` (cream text) for dark ones.
 */
export default function Logo({
  height = 26,
  variant = "ink",
  className,
}: {
  height?: number;
  variant?: "ink" | "light";
  className?: string;
}) {
  const src = variant === "light" ? logoLight : logoInk;
  return (
    <Link
      href="/"
      className={`inline-flex shrink-0 items-center ${className ?? ""}`}
      aria-label="Aethyl Global, home"
    >
      <Image
        src={src}
        alt="Aethyl"
        priority={variant === "ink"}
        style={{ height, width: "auto" }}
        sizes={`${Math.round(height * 4)}px`}
      />
    </Link>
  );
}

export function Wordmark({ size = 28 }: { size?: number }) {
  return (
    <span className="inline-flex items-baseline leading-none tracking-[-0.03em]" style={{ fontSize: size }} aria-hidden="true">
      <span className="font-light">Aeth</span>
      <span className="font-extrabold">yl</span>
      <span className="mark ml-[0.12em] !size-[0.3em] rounded-full" />
      <span className="ml-3 self-center text-[0.38em] font-medium uppercase tracking-[0.32em] text-muted-foreground">Global</span>
    </span>
  );
}

/** The brand pillar mark, transparent background (white pillars, for dark surfaces). */
export function LogoMark({ className }: { className?: string }) {
  return <Image src={mark} alt="" width={64} height={64} className={`block shrink-0 ${className ?? ""}`} />;
}
