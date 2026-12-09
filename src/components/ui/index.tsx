/**
 * Small UI primitives. Class helpers rather than components for buttons,
 * so they work on <Link>, <a> and <button> alike.
 */

export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

type ButtonVariant = "default" | "audit" | "outline" | "ghost" | "link";
type ButtonSize = "sm" | "default" | "lg";

const base =
  "inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-sm font-semibold tracking-[-0.01em] transition-[background-color,color,border-color,transform] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-[18px] [&_svg]:shrink-0 [&_svg]:rounded-[3px] [&_svg]:border [&_svg]:border-current/40 [&_svg]:p-[2px] [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg]:-translate-y-px hover:[&_svg]:translate-x-px active:scale-[0.97] [-webkit-tap-highlight-color:transparent]";

const variants: Record<ButtonVariant, string> = {
  // Secondary: solid ink (white on dark bands), like the reference's black buttons.
  default: "bg-foreground text-background hover:bg-foreground/85",
  // The main call to action. Always royal blue.
  audit: "bg-blue text-white hover:bg-[#2741d4]",
  outline: "border border-foreground/30 bg-transparent text-foreground hover:border-foreground",
  ghost: "text-muted-foreground hover:text-foreground",
  link: "text-foreground underline decoration-1 underline-offset-4 hover:decoration-2",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-[13px]",
  default: "h-10 px-4 text-[13px]",
  lg: "h-12 px-5 text-[14px]",
};

export function buttonVariants({
  variant = "default",
  size = "default",
  className,
}: { variant?: ButtonVariant; size?: ButtonSize; className?: string } = {}) {
  return cn(base, variants[variant], variant === "link" ? "" : sizes[size], className);
}

export function Badge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-border px-2.5 py-1 text-xs text-muted-foreground",
        className
      )}
    >
      {children}
    </span>
  );
}

/**
 * Small sentence-case eyebrow above a heading, e.g. "What we do". `index` is
 * accepted for older call sites but no longer shown: the reference layout
 * uses plain eyebrows, not numbered sections.
 */
export function SectionLabel({
  children,
  className,
}: {
  index?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return <p className={cn("label flex items-center gap-2", className)}>{children}</p>;
}

export function SectionHeading({
  title,
  description,
  label,
  index,
  as: Tag = "h2",
  align = "left",
  className,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  label?: string;
  index?: string;
  as?: "h1" | "h2";
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      data-reveal
      className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}
    >
      {label && (
        <SectionLabel index={index} className={cn("mb-4", align === "center" && "justify-center")}>
          {label}
        </SectionLabel>
      )}
      <Tag data-split className="font-display text-[28px] leading-[1.12] text-balance sm:text-[40px] lg:text-[46px]">
        {title}
      </Tag>
      {description && (
        <p
          className={cn(
            "mt-5 max-w-xl text-base leading-relaxed text-muted-foreground text-pretty sm:text-[17px]",
            align === "center" && "mx-auto"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
