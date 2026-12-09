import { Mail } from "lucide-react";
import ContactForm from "./ContactForm";
import { SectionLabel } from "./ui";
import { CONTACT, EMAILS } from "@/lib/site";

const callCovers = [
  "How your business runs today, and where it gets stuck",
  "Where software, marketing, accounting or tax help would matter most",
  "What to tackle first, with a rough scope and budget range",
];

/** Form + contact details. Used on /contact and at the end of service pages. */
export default function ContactPanel({
  heading,
  headingAs = "h2",
  defaultNeed,
}: {
  heading: string;
  headingAs?: "h1" | "h2";
  defaultNeed?: string;
}) {
  const Heading = headingAs;
  return (
    <section id="contact" className="satin-light scroll-mt-16 py-14 sm:py-28">
      <div className="container-page grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <SectionLabel className="mb-4">Contact</SectionLabel>
          <Heading className="font-display text-[28px] leading-[1.12] text-balance sm:text-[48px]">
            {heading}
          </Heading>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
            A free 30-minute video call about what your business needs. You leave
            with a clear recommendation, whether or not you work with us.
          </p>

          <h3 className="label mt-12">What we cover</h3>
          <ol className="mt-4 space-y-2">
            {callCovers.map((item, i) => (
              <li key={item} className="flex gap-3 rounded-lg bg-white px-4 py-3.5 text-[15px] text-muted-foreground">
                <span className={i === 0 ? "text-[13px] font-semibold tabular-nums leading-6 text-blue" : "text-[13px] tabular-nums leading-6 text-subtle"}>0{i + 1}</span>
                {item}
              </li>
            ))}
          </ol>

          <h3 className="label mt-12">Prefer email?</h3>
          <ul className="mt-5 divide-y border-y">
            {EMAILS.map((e) => (
              <li key={e}>
                <a href={`mailto:${e}`} className="flex items-center gap-3 py-4 text-sm transition-colors hover:text-foreground">
                  <Mail className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  <span className="min-w-0 truncate font-medium">{e}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[13px] text-subtle">
            Remote team · Clients across {CONTACT.regions}
          </p>
        </div>

        <ContactForm defaultNeed={defaultNeed} />
      </div>
    </section>
  );
}
