import Link from "next/link";
import { buttonVariants } from "@/components/ui";
import { pillars } from "@/data/services";

export default function NotFound() {
  return (
    <section className="py-16 sm:py-32">
      <div className="container-page max-w-xl text-center">
        <p className="label">Error 404</p>
        <h1 className="font-display mt-4 text-[28px] leading-[1.1] sm:text-[52px]">Page <em>not found</em></h1>
        <p className="mt-4 text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist. Try one of these instead:
        </p>
        <ul className="mt-8 flex flex-wrap justify-center gap-2">
          {pillars.map((p) => (
            <li key={p.id}>
              <Link href={`/services#${p.id}`} className={buttonVariants({ variant: "outline", size: "sm" })}>
                {p.name}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/" className={buttonVariants({ variant: "link", className: "mt-8" })}>
          Back to home
        </Link>
      </div>
    </section>
  );
}
