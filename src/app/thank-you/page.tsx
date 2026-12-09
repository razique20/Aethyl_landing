import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui";
import { CONTACT } from "@/lib/site";

// Intentionally noindex: a post-form confirmation page has no search value.
// It is NOT disallowed in robots.txt, so Google can crawl it and see this tag.
export const metadata: Metadata = {
  title: "Thank you",
  robots: { index: false, follow: true },
};

export default function ThankYou() {
  return (
    <section className="satin-light py-16 sm:py-32">
      <div className="container-page max-w-lg text-center">
        <div className="blob-3d mx-auto mb-10 w-40" aria-hidden="true" />
        <h1 className="font-display text-[28px] leading-[1.1] text-balance sm:text-[52px]">Thanks. We&apos;ve <em>got it.</em></h1>
        <p className="mt-5 text-[16px] sm:text-lg leading-relaxed text-muted-foreground">
          We&apos;ll reply within one working day to schedule your free 30-minute
          call. Need us sooner? Email{" "}
          <a href={`mailto:${CONTACT.email}`} className="break-all text-foreground underline underline-offset-4">
            {CONTACT.email}
          </a>{" "}
          or{" "}
          <a href={`mailto:${CONTACT.email2}`} className="break-all text-foreground underline underline-offset-4">
            {CONTACT.email2}
          </a>
          .
        </p>
        <Link href="/" className={buttonVariants({ variant: "outline", className: "mt-8" })}>
          Back to home
        </Link>
      </div>
    </section>
  );
}
