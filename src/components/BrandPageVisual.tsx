import { Archivo_Black, Inter } from "next/font/google";
import Image from "next/image";
import {
  AppWindow, ArrowUpRight, BarChart3, BriefcaseBusiness, Calculator,
  Check, ClipboardCheck, Code2, FileCheck2, Handshake, Layers3, Megaphone,
  MessageSquare, NotebookPen, ReceiptText, Rocket, Users, Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const display = Archivo_Black({ subsets: ["latin"], weight: "400", display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["500", "600"], display: "swap" });

type Tile = readonly [string, LucideIcon];
type Visual = { label: string; heading: string; tiles: readonly Tile[] };

const visualByContext: Record<string, Visual> = {
  about: { label: "Aethyl Global / How we help", heading: "Four areas. One point of contact.", tiles: [["Software", Code2], ["Marketing", Megaphone], ["Accounting", Calculator], ["Tax", ReceiptText]] },
  process: { label: "Aethyl Global / Project delivery", heading: "From a first call to launch.", tiles: [["Talk it through", MessageSquare], ["Agree the scope", ClipboardCheck], ["Review progress", FileCheck2], ["Launch and support", Rocket]] },
  careers: { label: "Aethyl Global / Careers", heading: "Build the work with us.", tiles: [["Engineering", Code2], ["Design", Layers3], ["Automation", Workflow], ["Marketing", Megaphone]] },
  journal: { label: "Aethyl Global / The Journal", heading: "Notes from the work.", tiles: [["Build systems", AppWindow], ["Improve operations", Workflow], ["Reach customers", Megaphone], ["Grow the team", Users]] },
  "websites & apps": { label: "Aethyl Journal / Websites & apps", heading: "Build for real users.", tiles: [["Plan the product", NotebookPen], ["Build a website", Code2], ["Design the app", AppWindow], ["Prepare to launch", Rocket]] },
  "crm, data & ai": { label: "Aethyl Journal / CRM, data & AI", heading: "Give the work a home.", tiles: [["Capture enquiries", MessageSquare], ["Manage the CRM", Layers3], ["Read the numbers", BarChart3], ["Automate handoffs", Workflow]] },
  "marketing & growth": { label: "Aethyl Journal / Marketing & growth", heading: "Make it easier to find you.", tiles: [["Find the audience", Users], ["Plan the message", NotebookPen], ["Publish the offer", Megaphone], ["Measure enquiries", BarChart3]] },
  "accounting & tax": { label: "Aethyl Journal / Accounting & tax", heading: "Keep the figures in view.", tiles: [["Keep the books", Calculator], ["Organise records", ReceiptText], ["Check requirements", ClipboardCheck], ["Work with a partner", Handshake]] },
  default: { label: "Aethyl Global / Business services", heading: "What are you working on?", tiles: [["Build a website", AppWindow], ["Connect your systems", Workflow], ["Grow your reach", Megaphone], ["Get partner support", BriefcaseBusiness]] },
};

export default function BrandPageVisual({ current, eyebrow }: { current?: string; eyebrow?: string }) {
  const key = (current || eyebrow || "").trim().toLowerCase();
  const visual = visualByContext[key] ?? visualByContext.default;
  return (
    <div
      data-aethyl-page-art={key || "default"}
      aria-hidden="true"
      className={`${inter.className} mx-auto w-full max-w-[486px] overflow-hidden border border-[#0a0a0b] bg-[#0a0a0b] text-white`}
    >
      <div className="flex items-center justify-between gap-2 border-b border-white/20 bg-[#1b34c0] px-4 py-3 sm:px-5">
        <span className="flex min-w-0 items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.11em] sm:text-[11px]">
          <Image src="/icon1.png" alt="" width={20} height={20} className="size-5 shrink-0" unoptimized />{visual.label}
        </span>
        <span className="size-2 shrink-0 bg-[#d4ff3f]" />
      </div>
      <div className="p-4 sm:p-6">
        <p className={`${display.className} text-balance text-[22px] leading-[1.08] tracking-[-0.035em] text-white sm:text-[30px]`}>{visual.heading}</p>
        <div className="mt-4 grid grid-cols-2 gap-px border border-white/20 bg-white/20 sm:mt-6">
          {visual.tiles.map(([label, Icon], index) => (
            <div key={label} className="flex min-w-0 flex-col items-start gap-2 bg-[#131417] px-3 py-2.5 sm:gap-3 sm:px-4 sm:py-3.5">
              <div className="flex w-full items-center justify-between gap-1">
                <Icon className="size-4 shrink-0 text-[#d4ff3f] sm:size-[18px]" />
                <span className="text-[9px] leading-none text-[#a5a9b5]">0{index + 1}</span>
              </div>
              <span className="text-[11px] font-semibold leading-snug sm:text-[13px]">{label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between gap-2 border-t border-white/20 px-4 py-2 text-[9px] uppercase tracking-[0.12em] text-[#bfc4d4] sm:px-6">
        Aethyl Global <ArrowUpRight className="size-3 text-[#d4ff3f]" />
      </div>
    </div>
  );
}

export function BrandConfirmationMark() {
  return (
    <div data-aethyl-confirmation-art aria-hidden="true" className="mx-auto mb-8 grid size-24 grid-rows-[26px_1fr] border-2 border-[#0a0a0b] bg-[#0a0a0b] sm:size-28">
      <div className="flex items-center justify-between bg-[#1b34c0] px-2.5">
        <Image src="/icon1.png" alt="" width={16} height={16} className="size-4" unoptimized />
        <span className="size-1.5 bg-[#d4ff3f]" />
      </div>
      <div className="grid place-items-center">
        <span className="grid size-10 place-items-center border border-[#d4ff3f] bg-[#d4ff3f] text-[#0a0a0b]"><Check className="size-6" strokeWidth={2.6} /></span>
      </div>
    </div>
  );
}
