import type { Blog, ContentBlock } from "./blogs";

export const elvFiberTag = "ELV & Fiber";
export const elvFiberImage = "/blog/aethyl-elv-fiber-guides.svg";
const date = "2026-12-19T18:55:00+04:00";
const shared = { tag: elvFiberTag, date, author: "Aethyl Team", image: elvFiberImage, readTime: "3 min read" };
const sira = { label: "Dubai SIRA: Security system providers directory", url: "https://www.sira.gov.ae/en/companies.aspx" };
const privacy = { label: "UAE Government: Data protection laws", url: "https://u.ae/about-the-uae/digital-uae/data/data-protection-laws" };
const nist = { label: "NIST: Facility access credential guidance (U.S. federal context)", url: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-116r1.pdf" };
const splicing = { label: "Fiber Optic Association: Splicing and termination", url: "https://foa.org/tech/ref/OSP/term.html" };
const otdr = { label: "Fiber Optic Association: OTDR testing and trace interpretation", url: "https://www.thefoa.org/tech/ref/quickstart/OTDR.html" };
const p = (text: string): ContentBlock => ({ type: "paragraph", text });
const h = (text: string): ContentBlock => ({ type: "heading", text });

export const elvFiberBlogs: Blog[] = [
  {
    ...shared,
    slug: "cctv-planning-checklist-uae-business",
    title: "Planning CCTV for a UAE Business: What to Ask Before You Buy",
    seoTitle: "CCTV Planning Checklist for UAE Businesses",
    excerpt: "Set a clear purpose, evaluate installation and recording proposals, and agree on privacy and handover before buying business CCTV.",
    sources: [sira, privacy],
    content: [
      p("Start with a sentence about the job the cameras should do. Reviewing activity at a reception desk and documenting deliveries at a warehouse are different jobs. A useful quote explains how the design meets your purpose, what is outside scope, and what the person responsible for reviewing footage will actually see."),
      h("Give each bidder the same brief"),
      p("Use site type, operating hours, a rough idea of the areas in scope and the outcome you need. Ask for equipment, installation, recording and recurring costs as separate lines. Agree on who supplies power, network connections and any landlord approvals. Share detailed plans only with the selected, authorized provider when needed."),
      h("Decide who may see and keep recordings"),
      p("Ask the site owner to name the person who approves viewing and exports. Agree on a retention policy, how staff will be informed, and how the business will handle legitimate access or incident requests. Have the provider and the responsible business owner verify rules for the site and activity. In Dubai, SIRA provides a directory for checking security-system providers. A directory check is not a statement that your proposed site or design is approved."),
      h("Ask to see a handover, not just a picture"),
      p("Before sign-off, ask your provider to show a recent recording, playback and an authorized export using agreed test material. Ask them to note any exceptions, hand over the maintenance contacts and explain who handles an outage. Keep the named owner and service records somewhere the right staff can find them later."),
      p("If you are comparing quotes, [ask about CCTV through a trusted partner](/elv-and-fiber-services#cctv). An emirate, site type and rough timeframe are enough to start. Do not attach footage to an initial enquiry."),
    ],
  },
  {
    ...shared,
    slug: "office-access-control-permissions-checklist",
    title: "Office Access Control: Plan Who Gets In Before Choosing the Hardware",
    seoTitle: "Office Access Control: Permissions and Handover Checklist",
    excerpt: "Set sensible staff and visitor access rules, assign ownership for approvals and removals, and write down the handover checks for a new office.",
    sources: [nist, privacy],
    content: [
      p("A door reader will not decide who should enter an office or when that permission should end. Write down the policy first so suppliers are quoting for the same problem. You can do this with a short list of staff, visitor and contractor roles without sharing anyone's identity with bidders."),
      h("Agree on who approves and removes access"),
      p("For each role, note the areas and hours it needs, who can approve access, and when a permission expires. Decide who removes access when someone leaves or changes roles. Make one person responsible for checking that the change happened. For visitors, decide who sponsors the visit and who closes it out."),
      h("Write down what your building manages"),
      p("If you rent, check where building management's responsibility ends and your team's starts. Ask the provider to confirm accessibility, emergency egress and any required building approvals with the responsible parties. Keep the scope of the log separate from the permissions: decide who actually needs to view access history and for what purpose."),
      h("Make handover reflect a normal working day"),
      p("Have an authorized facilities representative watch the provider demonstrate how a staff member is added, a visitor permission expires, and a test credential is removed. Ask for the list of authorized administrators by role, the support contact and a short guide to everyday changes. NIST's facility guidance offers a useful risk-based reference in its U.S. federal context; it is not a UAE legal requirement."),
      p("For a new office or fit-out, [ask about physical access control](/elv-and-fiber-services#access-control) through Aethyl's trusted partners. Start with the property type, the number of doors and who will manage permissions."),
    ],
  },
  {
    ...shared,
    slug: "optical-fiber-splicing-scope-checklist",
    title: "Optical Fiber Splicing: What to Include in a Quote and Handover",
    seoTitle: "Optical Fiber Splicing Quote and Handover Checklist",
    excerpt: "Define the fiber links, ownership, outage window, labeling and acceptance evidence before asking a provider to quote for fiber splicing.",
    sources: [splicing, otdr],
    content: [
      p("A request for 'fiber splicing' can mean finishing a new link, joining sections during an extension or repairing an existing run. The number of joints alone does not tell a provider what to quote. Start by naming which endpoints and groups of fibers are in the job and which are outside it."),
      h("Separate new work from a live-service change"),
      p("Tell your provider whether the link is new or already in use. For an existing link, identify the service owner and agree who approves an outage or a staged change. Ask for written assumptions about access to the rooms, existing enclosures and site preparation. Do not assume a quote includes that work unless the quote says so."),
      h("Ask for the records the next technician will need"),
      p("The Fiber Optic Association distinguishes permanent splices from connections that can be disconnected. Ask the provider to identify which is being used where, how new joins will be housed and labeled, and which records you get. A strand-to-port schedule and a labeled enclosure record let your team match a test report to the right link later."),
      h("Agree what counts as accepted"),
      p("Write down the fibers to be tested, who sets the acceptance limits, the test method required by the project, and what the provider will deliver in both summary and original files. An estimate shown by the splicing machine is not a substitute for the agreed acceptance tests. Ask the provider to list any items left open and who owns the retest."),
      p("[Discuss an optical fiber splicing scope](/elv-and-fiber-services#fiber-splicing) with Aethyl for a partner introduction. Tell us whether it is new work or a repair, the emirate, and your target date."),
    ],
  },
  {
    ...shared,
    slug: "otdr-test-report-handover",
    title: "How to Read an OTDR Test Report at Fiber Handover",
    seoTitle: "OTDR Test Report: What to Check at Fiber Handover",
    excerpt: "Check whether a fiber handover report names the right link, documents test settings and exceptions, and includes the evidence your project requires.",
    sources: [otdr, splicing],
    content: [
      p("An optical time-domain reflectometer, or OTDR, gives a trace that shows how an optical fiber behaves along its length. The provider can use it to locate and assess events such as connectors and splices. As the buyer, your first job is simpler: check that the trace belongs to the link you paid to have tested."),
      h("Match the report to the cable schedule"),
      p("Ask for the link or fiber ID, both endpoint names, the test direction and wavelength, and the date of the test. If the project requires tests in both directions or at more than one wavelength, check that the report accounts for those combinations. Ask which reference leads were used and what that means for interpreting the end connectors."),
      h("Compare like with like"),
      p("An OTDR trace helps locate events; an end-to-end insertion-loss test answers a different question about the link as a whole. If the project requires both, ask for both. Do not choose a pass value from an unrelated project. Use the project's agreed test method and acceptance limits, and have the provider explain anomalous readings or exceptions in plain language."),
      h("Keep a usable baseline"),
      p("Retain a summary alongside the original trace files, matched to the same link labels. For a failed or incomplete result, record the corrective action, the responsible party and the retest date. Keep previous and replacement traces together so later maintenance staff can tell what was changed."),
      p("[Ask about OTDR testing and reporting](/elv-and-fiber-services#otdr-testing) through a trusted partner. Let us know whether this is new-link acceptance, a handover gap or a check on an existing fault."),
    ],
  },
  {
    ...shared,
    slug: "office-fit-out-elv-fiber-handover-checklist",
    title: "Office Fit-Out Handover: A Checklist for ELV and Fiber Work",
    seoTitle: "Office Fit-Out Handover Checklist for ELV and Fiber",
    excerpt: "Give facilities, IT and the fit-out provider a shared handover list for CCTV, access control and fiber works, with owners and evidence for each item.",
    sources: [sira, privacy, otdr],
    content: [
      p("At the end of an office fit-out, the CCTV system, door access and optical fiber links may arrive from different teams. Turn their submissions into one handover log. Each line should show what was delivered, the evidence needed, who accepts it and who takes over after signing."),
      h("Put responsibilities next to deliverables"),
      p("Give CCTV and access control their own lines. Record the responsible site owner, any applicable provider or building checks, the agreed demonstration and where the authorized team will keep the records. Give the fiber links their own list of IDs, endpoints and reports. That keeps a gap in one package from being lost in a general sign-off."),
      h("Plan the first week of use"),
      p("Ask who follows up if a recording isn't available, a new staff member needs permission or a link shows a fault. Put the first support contact and the escalation owner in the handover log. Separate the items that block occupancy or go-live from minor paperwork that can be finished later, and give each open item a date and an owner."),
      h("Transfer records without transferring unnecessary data"),
      p("Keep private plans, footage, credentials and access logs out of an open project tracker. The tracker can say who is allowed to access them and where the approved handover happens. For fiber, make sure the test files use the same labels as the cabling schedule. An independent review should be able to match every tested link to the report without guessing."),
      p("[See ELV and fiber services through trusted partners](/elv-and-fiber-services). If you need help defining one package or several, start with the emirate, the type of site and the handover date."),
    ],
  },
];
