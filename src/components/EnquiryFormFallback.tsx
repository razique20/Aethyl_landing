"use client";

import { useSyncExternalStore } from "react";
import { buttonVariants } from "./ui";
import { EMAILS } from "@/lib/site";

const subscribe = () => () => {};
const clientReady = () => true;
const serverReady = () => false;

/** Do not present an active JS-only form until its submit handler is attached. */
export function useEnquiryFormReady() {
  return useSyncExternalStore(subscribe, clientReady, serverReady);
}

export default function EnquiryFormFallback({ title = "Talk to the Aethyl team" }: { title?: string }) {
  return (
    <div className="rounded-2xl border border-border bg-white p-5 sm:p-7" data-enquiry-form-fallback>
      <p className="font-display text-[22px] leading-tight">{title}</p>
      <p className="mt-2 text-[15px] text-muted-foreground">Use our contact form or email us directly.</p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <a href="/contact" className={buttonVariants({ variant: "audit" })}>Open contact form</a>
        <a href={`mailto:${EMAILS[0]}`} className="text-[14px] font-medium text-blue underline">{EMAILS[0]}</a>
      </div>
    </div>
  );
}
