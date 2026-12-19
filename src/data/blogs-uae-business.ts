import type { Blog } from "./blogs";

const date = "2026-12-19T13:00:00+04:00";
const image = "/blog/aethyl-uae-business-guides.svg";
const author = "Aethyl Team";
const tag = "UAE Business";
const mainland = { label: "UAE Government: Steps to start a mainland business", url: "https://u.ae/en/information-and-services/business/doing-business/doing-business-on-the-mainland/steps-to-start-a-business-on-the-mainland" };
const freeZone = { label: "UAE Government: Starting a free-zone business", url: "https://u.ae/en/information-and-services/business/doing-business/doing-business-in-free-zones/starting-a-business-in-a-free-zone" };
const tenancy = { label: "Dubai Land Department: Register or renew a tenancy contract", url: "https://dubailand.gov.ae/en/eservices/register-renew-tenancy-contract/" };
const golden = { label: "ICP: UAE Golden Residency guide", url: "https://icp.gov.ae/en/services/uae-golden-residency/" };

export const uaeBusinessBlogs: Blog[] = [
  {
    slug: "uae-business-space-lease-checklist",
    tag, date, author, image, readTime: "3 min read",
    title: "Choosing Business Space in the UAE: A Checklist Before You Sign",
    seoTitle: "UAE Business Space Checklist Before You Sign a Lease",
    excerpt: "Compare the actual cost and permitted use of a UAE workspace before you sign, and know what to check with your licensing authority.",
    sources: [mainland, freeZone, tenancy],
    content: [
      { type: "paragraph", text: "A workspace is two decisions in one: Will your people work well there, and can the company use that address for what it plans to do? A desk that suits a two-person team may not meet the requirements for a workshop, a client-facing office or a business that handles stock." },
      { type: "heading", text: "Ask about the activity before the floor plan" },
      { type: "paragraph", text: "Write down the activity you are licensing, then ask the relevant licensing authority whether the type of space and the proposed address fit it. If a package includes a shared desk or workspace, ask what proof of address it provides and whether it covers the use you need. Requirements can vary by activity, emirate or free zone." },
      { type: "heading", text: "Compare like for like" },
      { type: "paragraph", text: "Ask each provider for a written schedule showing rent, deposit, any service charges, included amenities, fit-out responsibilities, renewal terms and exit costs. Calculate the cash due before moving in separately from the cost for the full term. An advertised monthly rate can miss either figure." },
      { type: "heading", text: "Check registration before paying" },
      { type: "paragraph", text: "For Dubai, check with the provider and the Dubai Land Department whether the agreement needs tenancy registration through Ejari, who is responsible for it and when you get proof. Confirm the tenancy document required for your specific licence with the licensing authority, rather than assuming every workspace is handled alike." },
      { type: "paragraph", text: "For a partner introduction, [ask about business space](/uae-business-services#business-space). Tell us the emirate, how many people need to use the space and what your company will do. No documents or payment are needed for the introduction." },
    ],
  },
  {
    slug: "uae-business-setup-mainland-vs-free-zone",
    tag, date, author, image, readTime: "3 min read",
    title: "Mainland or Free Zone? What to Check Before Setting Up in the UAE",
    seoTitle: "UAE Mainland vs. Free Zone: Business Setup Questions",
    excerpt: "Start with the activity, customers and space your company needs, then compare the setup steps and recurring costs on the same basis.",
    sources: [mainland, freeZone, { label: "Invest in Dubai: Business setup", url: "https://www.investindubai.gov.ae/en/business-setup" }],
    content: [
      { type: "paragraph", text: "The choice is not simply which package costs less. It's which licensing route fits the work you plan to do. Start with a one-sentence description of what customers will pay you for, where you'll serve them and what your team needs on day one." },
      { type: "heading", text: "Get the exact activity in writing" },
      { type: "paragraph", text: "The UAE Government's mainland and free-zone guides both start with your planned activities and the right legal structure. Ask each provider which activity it proposes, which authority issues the licence and whether an activity needs an extra approval. If the plan includes more than one activity, ask whether all of them can sit on the same licence." },
      { type: "heading", text: "Compare year one and year two" },
      { type: "paragraph", text: "Request an itemised quote: company formation, licence, renewals, premises, any visas you need and support that is optional. Ask what the headline quote leaves out and which costs are paid to an authority versus the provider. Compare like-for-like totals instead of comparing a setup fee with an all-in package." },
      { type: "heading", text: "Ask about the business you expect to run next year" },
      { type: "paragraph", text: "What happens if you add staff, move premises, start selling in a new market or add a regulated line of work? Ask the relevant authority or adviser how the specific licence would handle those changes. A quote is useful only when you know what it allows and what would require a change." },
      { type: "paragraph", text: "[Talk to Aethyl about business setup](/uae-business-services#business-setup) for an introduction to a trusted partner. The provider can explain the proposed scope and fees directly; the authority makes the licensing decision." },
    ],
  },
  {
    slug: "uae-golden-visa-preparation-checklist",
    tag, date, author, image, readTime: "3 min read",
    title: "Preparing for a UAE Golden Visa Discussion: Questions to Ask First",
    seoTitle: "UAE Golden Visa: A Preparation Checklist",
    excerpt: "Use the official Golden Residency categories to organise your first discussion and ask what evidence and application route apply to you.",
    sources: [golden, { label: "UAE Government: Golden visa overview", url: "https://u.ae/en/information-and-services/visa-and-emirates-id/Types-of-visas/golden-visa" }],
    content: [
      { type: "paragraph", text: "A useful first Golden Visa conversation starts with the category, not a promised result. The UAE's Federal Authority for Identity, Citizenship, Customs and Port Security (ICP) explains Golden Residency categories and the supporting evidence for each. Read the current official description before paying anyone to prepare an application." },
      { type: "heading", text: "Ask which criteria and authority apply" },
      { type: "paragraph", text: "Ask the provider which category it proposes, which public authority decides the application and what evidence it expects you to have. If it cannot explain which official requirement an item addresses, ask for a link to the relevant requirement or confirm it with the authority." },
      { type: "heading", text: "Separate documents you have from evidence you still need" },
      { type: "paragraph", text: "Make a list of what is ready, what may need to be obtained and what only an authority or third party can issue. If somebody else will handle the submission, confirm exactly what they will do, what you will do, and where confidential files should be uploaded. Don't send identity documents via an introductory email." },
      { type: "heading", text: "Ask about fees and decision points" },
      { type: "paragraph", text: "Request a written breakdown that separates official fees from the provider's service fees and states what happens if you decide not to proceed or the application is not approved. Treat handling support and approval as separate things. The relevant authority makes the decision." },
      { type: "paragraph", text: "[Ask about Golden Visa support](/uae-business-services#golden-visa) if you want a trusted partner introduction. Your first message only needs to outline the kind of support you want. It isn't an eligibility assessment." },
    ],
  },
  {
    slug: "uae-investment-adviser-questions",
    tag, date, author, image, readTime: "3 min read",
    title: "Questions to Ask Before Discussing an Investment Plan in the UAE",
    seoTitle: "UAE Investment Plans: Questions to Ask a Provider",
    excerpt: "Understand who you are dealing with, what they are permitted to do and what a proposal would cost before you sign or transfer funds.",
    sources: [
      { label: "UAE Capital Market Authority: Licensed companies", url: "https://uaecma.gov.ae/en/open-data/licensed-companies" },
      { label: "Dubai Financial Services Authority: Public register of firms", url: "https://www.dfsa.ae/public-register/firms" },
      { label: "ADGM Financial Services Regulatory Authority: Public register", url: "https://www.adgm.com/public-registers/fsra" },
    ],
    content: [
      { type: "paragraph", text: "Start by knowing whether you are getting information, a referral or regulated advice. Write down what you want to understand: fees, how long money might be committed, what could go wrong and who is responsible for explaining it. An introduction does not establish that a provider is authorised for the work you need." },
      { type: "heading", text: "Check the legal entity and its permissions" },
      { type: "paragraph", text: "Ask for the provider's full legal name, regulator, reference number and the specific activity it is permitted to carry out. Use the applicable official register yourself. The UAE Capital Market Authority, DFSA and ADGM FSRA maintain separate records. A similar name or an entry for a different permitted activity is not enough." },
      { type: "heading", text: "Separate risk, fees and access to funds" },
      { type: "paragraph", text: "Ask for written answers on what you could lose, who would hold your funds, how and when you could exit, and every charge involved. Ask who pays the provider, including whether they receive a commission or referral payment. If an offer depends on urgency or won't let you verify the entity independently, pause before signing or sending money." },
      { type: "heading", text: "Keep the introduction separate from the decision" },
      { type: "paragraph", text: "At the first meeting, ask what is being offered and what documents you should review. Don't share banking credentials or make a transfer as part of an introduction. If advice is needed, obtain it from a provider with the relevant permissions and confirm whom you are contracting with before proceeding." },
      { type: "paragraph", text: "Aethyl does not give investment advice, recommend products, arrange investments or accept funds. [Ask about a provider introduction](/uae-business-services#investment-plans) to start a discussion with no obligation to proceed." },
    ],
  },
];
