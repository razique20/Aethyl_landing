import type { LocalCopy } from "./types";

/** Unique copy for every software service × city page. */
export const softwareCopy: Record<string, LocalCopy> = {
  /* ---------------- Website development ---------------- */
  "website-development/dubai": {
    intro:
      "Dubai buyers compare several suppliers on their phones before they ever call, and many of them message on WhatsApp first. We build fast, bilingual business websites that turn that browsing into enquiries you can track.",
    points: [
      ["English and Arabic, properly", "Right-to-left layouts that are designed for Arabic, not mirrored as an afterthought, with separate SEO for each language."],
      ["WhatsApp as a lead channel", "Click-to-chat buttons with pre-filled messages, tracked in Google Analytics so you can see which pages start conversations."],
      ["Mainland and free zone details", "Trade licence details, multiple branches and free zone addresses shown clearly, which builds trust with corporate buyers."],
    ],
    faq: {
      q: "Can our Dubai website be in both English and Arabic?",
      a: "Yes. We build both languages into the site from the start, with proper right-to-left layouts, translated metadata and hreflang tags so Google shows the right version to each visitor.",
    },
  },
  "website-development/abu-dhabi": {
    intro:
      "Many Abu Dhabi companies sell to government entities, energy majors and large groups, and those buyers check your website during procurement. We build credible, well-structured sites that answer their questions before they ask.",
    points: [
      ["Built for procurement checks", "Clear company profile, certifications, capability statements and downloadable documents, organised the way vendor registration teams look for them."],
      ["Arabic-first where it counts", "Arabic versions of key pages for public sector audiences, with consistent terminology across both languages."],
      ["Accessible and secure", "WCAG-aligned accessibility, HTTPS everywhere and sensible security headers, which larger clients increasingly ask about."],
    ],
    faq: {
      q: "Do you build websites for companies that supply the Abu Dhabi government?",
      a: "Yes. We focus on what procurement and vendor teams look for: a clear capability statement, certifications, case studies and contact routes that go to the right person. The work is delivered remotely in Gulf Standard Time.",
    },
  },
  "website-development/riyadh": {
    intro:
      "In Saudi Arabia the default experience is Arabic, and buyers notice when a site is a translated English template. We design Arabic-first business websites for Riyadh companies, with English as a strong second language.",
    points: [
      ["Arabic-first design", "Typography, spacing and navigation planned for Arabic from day one, then adapted to English, rather than the other way round."],
      ["Saudi search habits", "Keyword research in Saudi Arabic as well as Modern Standard Arabic, so you rank for the phrases local buyers actually type."],
      ["PDPL-aware forms", "Contact forms and cookies set up with Saudi Arabia's Personal Data Protection Law in mind: clear consent and only the data you need."],
    ],
    faq: {
      q: "Is an Arabic-first website really necessary in Riyadh?",
      a: "For most consumer-facing and many B2B businesses, yes. Arabic is the main language of search and browsing for a large share of Saudi buyers, and a site built for it converts better than a translated one.",
    },
  },
  "website-development/doha": {
    intro:
      "Doha businesses serve a mix of Qatari, expatriate and international clients, so the website has to feel polished in both English and Arabic. We build bilingual sites that look premium and load quickly on mobile.",
    points: [
      ["Premium, bilingual presentation", "A design that suits hospitality, trading and professional services audiences in Qatar, in English and Arabic."],
      ["Fast on mobile data", "Optimised images and lean code so pages load quickly on phones, where most first visits happen."],
      ["Data protection built in", "Forms and analytics set up with Qatar's Personal Data Privacy Protection Law in mind, with clear privacy notices."],
    ],
    faq: {
      q: "How long does a business website for a Doha company take?",
      a: "A typical bilingual business website takes four to eight weeks, depending on the number of pages and how ready the content is. We confirm the timeline in a fixed written scope after the first call.",
    },
  },
  "website-development/mumbai": {
    intro:
      "Mumbai buyers are mobile-first, price-aware and quick to compare. We build fast business websites that work on mid-range Android phones and patchy connections, and that route enquiries straight to WhatsApp or your sales team.",
    points: [
      ["Built for Android and 4G", "Lightweight pages tested on mid-range Android devices, where most Indian traffic comes from."],
      ["WhatsApp and call-back leads", "Enquiry forms that push leads to WhatsApp Business or your CRM, so nobody waits for a reply."],
      ["DPDP Act-aware", "Consent and privacy notices written with India's Digital Personal Data Protection Act 2023 in mind."],
    ],
    faq: {
      q: "Can you quote a website project in rupees?",
      a: "Yes. We quote in INR for Mumbai clients, with a fixed price agreed in a written scope before work starts.",
    },
  },
  "website-development/london": {
    intro:
      "London buyers expect a site that looks like it belongs next to the best in its sector, loads instantly and handles their data properly. We build polished, UK GDPR-aware business websites for London companies.",
    points: [
      ["Cookie consent done right", "Consent banners and analytics set up to meet UK GDPR and PECR rules, so tracking only runs after visitors agree."],
      ["Core Web Vitals", "Pages built to pass Google's speed and stability checks, which matter in competitive London search results."],
      ["Credibility signals", "Companies House details, accreditations, case studies and reviews placed where buyers look for them."],
    ],
    faq: {
      q: "Will our London website be GDPR compliant?",
      a: "We build the technical side to UK GDPR and PECR standards: consent before tracking, a clear privacy notice and minimal data collection. Your own legal adviser should review the final privacy policy wording.",
    },
  },
  "website-development/new-york": {
    intro:
      "New York is one of the busiest markets for web accessibility lawsuits, and buyers there judge a business in seconds. We build fast, accessible websites that make your positioning clear and reduce that legal risk.",
    points: [
      ["Accessibility from the start", "Sites built and tested against WCAG 2.2 AA: keyboard navigation, contrast, alt text and screen reader checks."],
      ["Sharp positioning", "Messaging that says who you serve and why you are different above the fold, because New York buyers do not scroll for it."],
      ["Built to convert", "Clear calls to action, short forms and call scheduling that route leads straight into your CRM."],
    ],
    faq: {
      q: "Can you make our website ADA accessible?",
      a: "We design and build to WCAG 2.2 AA, which is the standard most ADA website claims refer to, and we test with keyboard and screen reader checks. We can also audit and fix an existing site.",
    },
  },
  "website-development/chicago": {
    intro:
      "Chicago's B2B companies in logistics, manufacturing and professional services often have websites that undersell what they do. We build clear, fast sites that explain your capabilities and generate quote requests.",
    points: [
      ["Capability-led pages", "Service, industry and location pages that match how procurement and operations buyers search."],
      ["Quote request flows", "RFQ forms that collect the details your team needs, with file uploads and automatic routing to the right person."],
      ["Local and Midwest SEO", "Pages structured to rank in Chicago and the wider Midwest, including suburbs where many industrial buyers are based."],
    ],
    faq: {
      q: "Do you work with manufacturing and logistics companies in Chicago?",
      a: "Yes. B2B companies in these sectors are a good fit: we build capability pages, RFQ forms and CRM integrations so quote requests reach your team quickly. We work remotely in Central Time.",
    },
  },

  /* ---------------- E-commerce ---------------- */
  "ecommerce-development/dubai": {
    intro:
      "Dubai shoppers expect next-day delivery, Arabic and English storefronts and the option to pay in instalments. We build e-commerce stores that compete with the big marketplaces on experience, not just price.",
    points: [
      ["Tabby, Tamara and Apple Pay", "Buy-now-pay-later and wallet payments at checkout, which noticeably lift basket sizes in the UAE."],
      ["Local delivery and COD", "Delivery zones, same-day options and cash on delivery where you still need it, connected to your courier."],
      ["Marketplace sync", "Stock kept in step with marketplaces like Amazon.ae and Noon, so you do not oversell."],
    ],
    faq: {
      q: "Can our Dubai online store take instalment payments?",
      a: "Yes. We integrate buy-now-pay-later providers such as Tabby and Tamara alongside card and Apple Pay checkout, subject to their merchant approval.",
    },
  },
  "ecommerce-development/abu-dhabi": {
    intro:
      "Abu Dhabi brands often sell to both consumers and businesses, sometimes from the same catalogue. We build online stores that handle both, with VAT-correct invoices and bilingual product pages.",
    points: [
      ["B2C and B2B in one store", "Trade pricing, bulk order forms and quote requests alongside a normal consumer checkout."],
      ["VAT-correct invoicing", "Tax invoices that show the details UAE VAT rules require, generated automatically for every order."],
      ["Bilingual catalogue", "Product data managed once and published in English and Arabic."],
    ],
    faq: {
      q: "Can one online store serve consumers and trade customers?",
      a: "Yes. We set up customer groups with their own prices, minimum quantities and payment terms, so trade buyers and consumers use the same store with different rules.",
    },
  },
  "ecommerce-development/riyadh": {
    intro:
      "Saudi e-commerce is growing fast, and shoppers expect mada, Apple Pay and Arabic-first stores. We build custom stores, or extend platforms like Salla and Zid, for Riyadh brands that have outgrown templates.",
    points: [
      ["mada and STC Pay", "Checkout with the payment methods Saudi shoppers use most, plus buy-now-pay-later where it fits."],
      ["Salla or Zid, or custom", "We extend local platforms with custom features, or build a custom store when you need more control."],
      ["ZATCA-ready invoicing", "Invoices structured with ZATCA's e-invoicing (Fatoorah) requirements in mind, connected to your accounting system."],
    ],
    faq: {
      q: "Should we use Salla or Zid or build a custom store?",
      a: "Salla and Zid are a strong start for many Saudi brands. A custom build makes sense when you need complex pricing, integrations or B2B flows those platforms cannot handle. We will tell you honestly which fits.",
    },
  },
  "ecommerce-development/doha": {
    intro:
      "Doha's online shoppers are used to quick delivery apps and premium brands. We build e-commerce stores for Qatar businesses that feel just as smooth, in English and Arabic, priced in QAR.",
    points: [
      ["QAR pricing and local payments", "Prices, checkout and receipts in Qatari riyals, with card and Apple Pay payments."],
      ["Delivery slots", "Customers choose delivery windows that your team or courier can actually meet."],
      ["Premium product pages", "Rich imagery and clear details for hospitality, fashion and lifestyle products."],
    ],
    faq: {
      q: "Can you connect our Doha store to a local courier?",
      a: "Usually, yes. If your courier has an API we connect orders, labels and tracking directly; if not, we set up a simple daily export your team can use.",
    },
  },
  "ecommerce-development/mumbai": {
    intro:
      "Indian D2C brands live and die by checkout conversion and return rates. We build fast online stores for Mumbai brands with UPI checkout, COD controls and shipping integrations that keep margins healthy.",
    points: [
      ["UPI-first checkout", "UPI, cards, net banking and wallets through Razorpay or a similar gateway, with one-tap UPI on mobile."],
      ["COD with controls", "Cash on delivery with pin-code rules and order confirmation, which cuts fake orders and returns."],
      ["GST invoices and shipping", "GST-compliant invoices plus shipping aggregators like Shiprocket for labels, tracking and returns."],
    ],
    faq: {
      q: "How do you reduce COD returns for Indian stores?",
      a: "We add pin-code serviceability checks, WhatsApp or SMS order confirmation and optional partial prepayment, so only genuine COD orders are shipped.",
    },
  },
  "ecommerce-development/london": {
    intro:
      "UK shoppers expect Klarna, Apple Pay and painless returns, and cross-border selling to the EU now involves customs. We build online stores for London brands that handle both smoothly.",
    points: [
      ["Klarna and wallet payments", "Klarna, Apple Pay and Google Pay alongside cards, through Stripe or Shopify Payments."],
      ["UK and EU shipping", "Duties and taxes handled correctly for EU orders since Brexit, so customers are not surprised at delivery."],
      ["Returns that build loyalty", "Self-serve returns portals that turn returns into exchanges where possible."],
    ],
    faq: {
      q: "Can our London store sell to customers in the EU?",
      a: "Yes. We set up EU shipping with duties and taxes calculated at checkout where possible, so orders clear customs without surprise fees for your customers.",
    },
  },
  "ecommerce-development/new-york": {
    intro:
      "New York brands compete against the best direct-to-consumer stores in the world. We build fast, accessible Shopify and headless stores that convert, with the payment options and tax handling US shoppers expect.",
    points: [
      ["Shop Pay, Apple Pay and Affirm", "Accelerated checkouts and pay-over-time options that lift conversion on mobile."],
      ["Sales tax handled", "Multi-state sales tax calculated automatically, which matters once you sell beyond New York."],
      ["Accessible storefront", "WCAG-aligned product pages and checkout, which reduces legal risk in a lawsuit-heavy market."],
    ],
    faq: {
      q: "Do you build headless Shopify stores?",
      a: "Yes, when the brand needs it. Headless builds suit stores with heavy content or custom experiences. For many New York brands a well-built Shopify theme is faster and cheaper, and we will say so.",
    },
  },
  "ecommerce-development/chicago": {
    intro:
      "Many Chicago companies sell to other businesses: distributors, manufacturers and food suppliers whose customers still order by email and phone. We build B2B e-commerce portals that move those orders online.",
    points: [
      ["B2B ordering portals", "Customer-specific catalogues, price lists, quick order by SKU and repeat orders."],
      ["ERP and inventory sync", "Orders, stock and invoices synced with systems like NetSuite or QuickBooks."],
      ["Net terms and purchase orders", "Pay on account, PO numbers and credit limits, the way trade customers expect to buy."],
    ],
    faq: {
      q: "Can our trade customers order online with their own prices?",
      a: "Yes. Each account sees its own catalogue, prices and payment terms after logging in, and orders flow into your ERP or accounting system.",
    },
  },

  /* ---------------- Custom dashboards ---------------- */
  "custom-dashboards/dubai": {
    intro:
      "Dubai owners often run several companies or branches and piece together performance from spreadsheets each month. We build live dashboards that put sales, cash and operations for every entity on one screen.",
    points: [
      ["Multi-entity view", "Mainland and free zone companies, branches and brands shown separately and combined."],
      ["AED and multi-currency", "Figures converted consistently when you trade in USD, EUR or other currencies."],
      ["Mobile for owners", "A phone-friendly view for owners who check numbers between meetings."],
    ],
    faq: {
      q: "Can one dashboard combine several of our UAE companies?",
      a: "Yes. We connect each company's data sources and show both entity-level and group-level numbers, with consistent definitions across all of them.",
    },
  },
  "custom-dashboards/abu-dhabi": {
    intro:
      "Abu Dhabi contractors, healthcare providers and government suppliers report to demanding clients and boards. We build dashboards that produce consistent, auditable numbers for those reports.",
    points: [
      ["Board and client reporting", "Monthly reporting packs generated from the same live data, so numbers always match."],
      ["Project and contract tracking", "Progress, costs and milestones per contract, for construction and service businesses."],
      ["Access control", "Role-based access so each team, client or partner sees only what they should."],
    ],
    faq: {
      q: "Can the dashboard produce reports for our clients?",
      a: "Yes. We build exportable report views, PDF or spreadsheet, from the same data the dashboard uses, so client reports and internal numbers never disagree.",
    },
  },
  "custom-dashboards/riyadh": {
    intro:
      "Riyadh companies are growing quickly, often across several cities, and leadership needs a clear view of performance. We build bilingual dashboards that track sales, projects and operations across the Kingdom.",
    points: [
      ["Arabic and English views", "Labels, reports and exports in both languages for mixed leadership teams."],
      ["Region-by-region performance", "Compare branches and cities across Saudi Arabia side by side."],
      ["Data stays where it should", "Hosting options chosen with Saudi data protection rules in mind."],
    ],
    faq: {
      q: "Can our dashboard be in Arabic?",
      a: "Yes. We build dashboards with Arabic and English labels and right-to-left layouts, so every team member can use it in their preferred language.",
    },
  },
  "custom-dashboards/doha": {
    intro:
      "Hospitality, trading and construction firms in Doha juggle many moving parts. We build dashboards that pull bookings, stock, projects and finance into one live view for Qatar teams.",
    points: [
      ["Hospitality and occupancy", "Bookings, occupancy and revenue per outlet updated daily."],
      ["Trading and stock", "Stock levels, margins and slow movers for trading companies."],
      ["One version of the truth", "Finance and operations reading from the same numbers."],
    ],
    faq: {
      q: "What systems can a Doha dashboard connect to?",
      a: "Most common systems: accounting software, POS, booking platforms, spreadsheets and databases. If a system has an API or export, we can usually connect it.",
    },
  },
  "custom-dashboards/mumbai": {
    intro:
      "Mumbai businesses run high volumes with lean teams, so daily numbers matter. We build dashboards for D2C brands, financial services firms and manufacturers that show what is happening today, not last month.",
    points: [
      ["D2C unit economics", "Orders, returns, CAC and contribution margin by channel and SKU."],
      ["Tally and Zoho data", "Connections to accounting systems commonly used in India, such as Tally and Zoho Books."],
      ["Daily WhatsApp summaries", "Key numbers sent to owners each morning on WhatsApp or email."],
    ],
    faq: {
      q: "Can you connect a dashboard to Tally?",
      a: "Usually, yes. We extract data from Tally through its integration options or scheduled exports and combine it with your sales and operations data.",
    },
  },
  "custom-dashboards/london": {
    intro:
      "London SMEs often have the data but not the time to make sense of it. We build dashboards for professional services, e-commerce and property businesses that connect Xero, CRM and operations data.",
    points: [
      ["Xero and QuickBooks", "Live connections to the accounting tools most UK SMEs use."],
      ["Utilisation and margins", "Billable hours, project margins and pipeline for agencies and consultancies."],
      ["Investor-ready reporting", "Clean monthly metrics for boards and investors."],
    ],
    faq: {
      q: "Can you build a dashboard on top of Xero?",
      a: "Yes. Xero is one of the most common sources we connect. We combine it with CRM, time tracking or e-commerce data for a full picture.",
    },
  },
  "custom-dashboards/new-york": {
    intro:
      "New York firms move fast and expect their numbers to keep up. We build dashboards for professional services, real estate and healthcare businesses that bring finance, pipeline and operations together.",
    points: [
      ["Portfolio and property views", "Occupancy, rent rolls and maintenance across a real estate portfolio."],
      ["Pipeline to cash", "Deals, invoices and collections linked so you can forecast cash properly."],
      ["Secure access", "Single sign-on and role-based access for teams that handle sensitive data."],
    ],
    faq: {
      q: "Can a dashboard handle sensitive client data securely?",
      a: "Yes. We use role-based access, encrypted connections and hosting that suits your requirements. For healthcare data we design with HIPAA obligations in mind and work with your compliance team.",
    },
  },
  "custom-dashboards/chicago": {
    intro:
      "Chicago logistics and manufacturing companies run on operational data: shipments, inventory, throughput and on-time delivery. We build dashboards that make those numbers visible to the whole team.",
    points: [
      ["Logistics KPIs", "On-time delivery, cost per shipment and carrier performance."],
      ["Production and inventory", "Throughput, downtime and stock levels from your ERP or WMS."],
      ["Wall screens and mobile", "Views for the warehouse floor as well as managers on the move."],
    ],
    faq: {
      q: "Can you connect to our ERP or warehouse system?",
      a: "Usually, yes. We connect through APIs, database access or scheduled exports from systems such as NetSuite, SAP Business One or common WMS platforms.",
    },
  },

  /* ---------------- CRM development ---------------- */
  "crm-development/dubai": {
    intro:
      "In Dubai, deals start on WhatsApp and Instagram as often as by email. We build custom CRMs that capture leads from every channel, so real estate, retail and services teams stop losing enquiries.",
    points: [
      ["WhatsApp inside the CRM", "Conversations from the WhatsApp Business API logged against each contact and deal."],
      ["Portal lead capture", "Leads from property portals, Meta ads and your website assigned automatically."],
      ["Commission tracking", "Agent and broker commissions calculated from closed deals."],
    ],
    faq: {
      q: "Can our CRM log WhatsApp conversations?",
      a: "Yes. Through the official WhatsApp Business API we link chats to contacts and deals, so the whole team can see the history.",
    },
  },
  "crm-development/abu-dhabi": {
    intro:
      "Abu Dhabi B2B sales cycles are long and involve tenders, approvals and many stakeholders. We build CRMs that track every opportunity, contact and document through that process.",
    points: [
      ["Tender and bid tracking", "Deadlines, documents and decisions for every tender in one place."],
      ["Stakeholder mapping", "Who decides, who influences and who you have met at each account."],
      ["Approval workflows", "Internal approvals for quotes and discounts before they go out."],
    ],
    faq: {
      q: "Can a CRM help us manage tenders?",
      a: "Yes. We add tender stages, deadlines, document storage and reminders, so your team never misses a submission date.",
    },
  },
  "crm-development/riyadh": {
    intro:
      "Riyadh sales teams often work in Arabic with customers and in English internally. We build bilingual CRMs that fit how your team sells across Saudi Arabia.",
    points: [
      ["Bilingual interface", "Arabic and English screens, records and templates."],
      ["Field sales on mobile", "Visit logging, routes and orders for teams covering several cities."],
      ["ZATCA-ready quotes", "Quotes and invoices that hand over cleanly to an e-invoicing compliant accounting system."],
    ],
    faq: {
      q: "Can our sales team use the CRM in Arabic?",
      a: "Yes. Every screen, label and email template can be in Arabic and English, and each user picks their language.",
    },
  },
  "crm-development/doha": {
    intro:
      "Doha businesses build their reputation on relationships and repeat clients. We build CRMs that keep every client's history, preferences and conversations in one place.",
    points: [
      ["Client history at a glance", "Every meeting, order and note in one timeline per client."],
      ["Corporate accounts", "Companies, contacts and contracts linked for B2B relationships."],
      ["Renewal reminders", "Automatic reminders before contracts and services renew."],
    ],
    faq: {
      q: "Is a custom CRM better than an off-the-shelf one?",
      a: "Not always. If a tool like HubSpot or Zoho fits your process, we will recommend it. A custom CRM makes sense when your process is unusual or the subscription costs for your team are high.",
    },
  },
  "crm-development/mumbai": {
    intro:
      "Mumbai teams handle high lead volumes from ads, portals and WhatsApp. We build CRMs that assign leads instantly, automate follow-ups and show which sources actually convert.",
    points: [
      ["Instant lead assignment", "Round-robin or rule-based routing, so leads are called within minutes."],
      ["WhatsApp and IVR", "WhatsApp messages and call logs from your telephony provider in one timeline."],
      ["Source-level ROI", "Cost per lead and cost per sale by campaign and portal."],
    ],
    faq: {
      q: "Can you connect our CRM to IndiaMART or property portals?",
      a: "Yes, where the portal provides an API or lead email. Leads flow into the CRM and are assigned immediately.",
    },
  },
  "crm-development/london": {
    intro:
      "London professional services and property firms need a CRM that matches how they win work, not a generic sales pipeline. We build custom CRMs with UK GDPR handling built in.",
    points: [
      ["Matter and project pipelines", "Pipelines for enquiries, proposals and engagements, not just deals."],
      ["GDPR tools", "Consent records, retention rules and subject access exports built in."],
      ["Outlook and Microsoft 365", "Email and calendar sync for teams that live in Outlook."],
    ],
    faq: {
      q: "Can the CRM help us with GDPR requests?",
      a: "Yes. We add consent tracking, retention rules and one-click exports for subject access requests, which makes compliance much easier to manage.",
    },
  },
  "crm-development/new-york": {
    intro:
      "New York firms often pay for Salesforce seats they barely use. We build focused CRMs, or simplify an existing setup, so your team actually logs its work and leadership can trust the pipeline.",
    points: [
      ["Built around your process", "Only the fields and stages your team really uses."],
      ["Migration from Salesforce or HubSpot", "Contacts, deals and history moved over cleanly."],
      ["Forecasts you can trust", "Pipeline reports leadership can rely on for planning."],
    ],
    faq: {
      q: "Can you migrate us off Salesforce?",
      a: "Yes. We map your data, migrate contacts, accounts, deals and activity history, and run both systems in parallel briefly so nothing is lost.",
    },
  },
  "crm-development/chicago": {
    intro:
      "Chicago distributors and manufacturers sell through account managers, reps and repeat orders. We build CRMs that track accounts, quotes and reorders, connected to your ERP.",
    points: [
      ["Account management", "Territories, reps and account health for long-term customers."],
      ["Quote to order", "Quotes converted into orders that flow straight into your ERP."],
      ["Reorder alerts", "Prompts when regular customers have not ordered on their usual cycle."],
    ],
    faq: {
      q: "Can the CRM connect to our ERP?",
      a: "Usually, yes. We sync customers, products, quotes and orders with systems like NetSuite, SAP Business One or QuickBooks, so reps see the full picture.",
    },
  },

  /* ---------------- Mobile apps ---------------- */
  "mobile-app-development/dubai": {
    intro:
      "Dubai has some of the highest smartphone use in the world, and customers expect apps to be as good as the big delivery and banking apps. We build iOS and Android apps for Dubai businesses with one shared codebase.",
    points: [
      ["Bilingual apps", "English and Arabic with right-to-left layouts on both platforms."],
      ["Apple Pay and local payments", "In-app payments with UAE gateways, Apple Pay and Google Pay."],
      ["Loyalty and bookings", "Membership, loyalty and booking features for retail, fitness and hospitality brands."],
    ],
    faq: {
      q: "Do you build apps for both iPhone and Android?",
      a: "Yes. We use React Native to build both from one codebase, which lowers cost and keeps features in step across platforms.",
    },
  },
  "mobile-app-development/abu-dhabi": {
    intro:
      "Abu Dhabi organisations often need apps for staff in the field: inspections, site reports and service visits. We build reliable field and internal apps that work even when the signal does not.",
    points: [
      ["Offline-first", "Data saved on the device and synced when the connection returns, ideal for remote sites."],
      ["Photos, forms and signatures", "Inspection checklists with photos, GPS and signatures."],
      ["Secure by design", "Device-level security and role-based access for sensitive operations."],
    ],
    faq: {
      q: "Can the app work without internet on site?",
      a: "Yes. We build offline-first apps that store data locally and sync automatically when a connection is available.",
    },
  },
  "mobile-app-development/riyadh": {
    intro:
      "Saudi consumers are heavy app users and expect Arabic-first design. We build iOS and Android apps for Riyadh businesses that feel native in Arabic and support local payments.",
    points: [
      ["Arabic-first UX", "Interfaces designed in Arabic first, with English as an option."],
      ["mada and Apple Pay", "In-app payments with the methods Saudi users trust."],
      ["Store listings in Arabic", "App Store and Google Play listings optimised for Arabic searches."],
    ],
    faq: {
      q: "Can our app accept mada payments?",
      a: "Yes, through Saudi payment gateways that support mada, alongside Apple Pay and cards. Your gateway needs to approve your merchant account.",
    },
  },
  "mobile-app-development/doha": {
    intro:
      "Doha brands in hospitality, retail and services use apps to keep loyal customers coming back. We build polished, bilingual apps that make booking, ordering and rewards simple.",
    points: [
      ["Bookings and reservations", "Tables, rooms, classes or appointments booked in a few taps."],
      ["Rewards that work", "Points and tiers that customers actually understand and use."],
      ["Push notifications with care", "Targeted messages that bring customers back without annoying them."],
    ],
    faq: {
      q: "How much does a mobile app cost in Qatar?",
      a: "It depends on scope. A focused first version usually costs far less than a full-featured app. After a free call we send a fixed quote, which we can give in QAR.",
    },
  },
  "mobile-app-development/mumbai": {
    intro:
      "India is an Android-first market with a wide range of devices and connection speeds. We build fast, lightweight apps for Mumbai businesses that perform well on budget phones.",
    points: [
      ["Built for budget Android", "Small app size and fast start-up, tested on mid-range devices."],
      ["UPI payments", "UPI intent flows and gateways like Razorpay for one-tap payments."],
      ["Vernacular-ready", "Support for Hindi and other Indian languages when you need it."],
    ],
    faq: {
      q: "Can the app support Hindi?",
      a: "Yes. We build multi-language support in from the start, so adding Hindi or other Indian languages is straightforward.",
    },
  },
  "mobile-app-development/london": {
    intro:
      "London startups and SMEs need an app that looks premium, launches quickly and handles data properly. We build iOS and Android apps with UK GDPR built in and a clear path from first version to scale.",
    points: [
      ["MVP in weeks", "A focused first version you can put in front of users quickly."],
      ["Privacy by design", "Consent, data minimisation and in-app account deletion as Apple and Google require."],
      ["Open Banking and payments", "Payments and banking features through regulated UK providers."],
    ],
    faq: {
      q: "How fast can we launch an MVP app?",
      a: "A focused MVP often takes eight to twelve weeks. We agree the feature list in a fixed scope so the timeline is clear from day one.",
    },
  },
  "mobile-app-development/new-york": {
    intro:
      "New York users have high expectations and little patience. We build iOS and Android apps for New York businesses that are fast, accessible and designed to keep users coming back.",
    points: [
      ["Accessibility built in", "VoiceOver, TalkBack and dynamic text support from the start."],
      ["Analytics from day one", "Events and funnels set up so you know what users do and where they drop off."],
      ["Subscriptions and payments", "In-app subscriptions, Apple Pay and Stripe, implemented to store rules."],
    ],
    faq: {
      q: "Do you handle App Store submission?",
      a: "Yes. We prepare store listings, privacy labels and review notes, and handle submission and any follow-up questions from Apple or Google.",
    },
  },
  "mobile-app-development/chicago": {
    intro:
      "Chicago's logistics, field service and healthcare companies rely on staff away from a desk. We build mobile apps for drivers, technicians and care teams that replace paper and phone calls.",
    points: [
      ["Driver and technician apps", "Jobs, routes, proof of delivery and timesheets on the phone."],
      ["Barcode and photo capture", "Scan items, capture photos and collect signatures in the field."],
      ["Connected to the office", "Updates flow straight into your dispatch, ERP or CRM."],
    ],
    faq: {
      q: "Can you build a proof-of-delivery app?",
      a: "Yes. Drivers capture photos, signatures, timestamps and GPS at each stop, and the data syncs to your office systems automatically.",
    },
  },

  /* ---------------- Business automation and AI ---------------- */
  "business-automation/dubai": {
    intro:
      "Dubai businesses field a constant stream of enquiries on WhatsApp, Instagram and email, often outside office hours. We build automations and AI agents that answer, qualify and route them in English and Arabic.",
    points: [
      ["24/7 WhatsApp assistant", "An AI agent that answers common questions, qualifies leads and books calls in English and Arabic."],
      ["Back-office automation", "Invoices, quotes and document handling automated between your tools."],
      ["Humans stay in control", "Clear handover to your team for anything sensitive or complex."],
    ],
    faq: {
      q: "Can an AI agent reply to customers in Arabic?",
      a: "Yes. Modern AI models handle Arabic well. We set the tone, the answers it may give and when it must hand over to a person, and test it with real conversations before launch.",
    },
  },
  "business-automation/abu-dhabi": {
    intro:
      "Abu Dhabi organisations deal with heavy documentation: tenders, permits, compliance records and reports. We automate the repetitive parts, so your team spends time on judgement rather than copying data.",
    points: [
      ["Document processing", "Data extracted from invoices, forms and PDFs and entered into your systems."],
      ["Approval workflows", "Requests routed, approved and logged with a full audit trail."],
      ["Report generation", "Recurring reports assembled automatically from your data."],
    ],
    faq: {
      q: "Is AI automation safe for sensitive documents?",
      a: "It can be, with the right setup. We choose providers and hosting to match your data requirements, keep audit logs and make sure a person reviews anything important.",
    },
  },
  "business-automation/riyadh": {
    intro:
      "Riyadh businesses are scaling fast, and manual processes do not scale with them. We automate sales, operations and finance workflows, and build AI agents that work in Arabic for Saudi customers.",
    points: [
      ["Arabic AI agents", "Customer service and lead qualification in Saudi Arabic and English."],
      ["Order and invoice flows", "Orders, invoices and payments synced between your tools automatically."],
      ["Data handling with PDPL in mind", "Automations designed around Saudi Arabia's personal data protection rules."],
    ],
    faq: {
      q: "What can we automate first?",
      a: "Usually the work your team repeats every day: lead follow-up, data entry between systems, quotes and reports. In the first call we pick the one or two automations that will save the most time.",
    },
  },
  "business-automation/doha": {
    intro:
      "Doha teams are often small for the volume of work they handle. We build automations that take repetitive admin off their plate, from bookings and confirmations to reports and reminders.",
    points: [
      ["Booking and confirmation flows", "Confirmations, reminders and follow-ups sent automatically."],
      ["Email and inbox triage", "AI that sorts, tags and drafts replies to incoming emails."],
      ["Simple, reliable tools", "Built on tools your team can understand and adjust."],
    ],
    faq: {
      q: "Do we need new software to automate our work?",
      a: "Often not. Many automations connect the tools you already use, such as email, spreadsheets, your CRM or accounting software.",
    },
  },
  "business-automation/mumbai": {
    intro:
      "Mumbai companies handle high transaction volumes with lean teams. We build automations and AI agents that process orders, payments and customer queries at scale, without adding headcount.",
    points: [
      ["WhatsApp at scale", "AI agents answering order, delivery and payment queries on WhatsApp Business."],
      ["Payment reconciliation", "UPI and gateway payments matched to invoices automatically."],
      ["Lead follow-up", "Instant replies and reminders so no lead goes cold."],
    ],
    faq: {
      q: "Can automation reconcile UPI payments?",
      a: "Yes. We pull settlement data from your gateway and match payments to invoices or orders, flagging only the exceptions for your team.",
    },
  },
  "business-automation/london": {
    intro:
      "London firms pay high salaries for skilled people who spend hours on admin. We automate client onboarding, document handling and reporting, with UK GDPR in mind throughout.",
    points: [
      ["Client onboarding", "Forms, ID checks, engagement letters and setup tasks run as one flow."],
      ["Document and email AI", "Summaries, extraction and draft replies for busy inboxes."],
      ["GDPR-aware AI", "Providers and data flows chosen so personal data is handled lawfully."],
    ],
    faq: {
      q: "Is using AI with client data GDPR compliant?",
      a: "It can be. We use providers with suitable data processing terms, minimise the personal data sent and document the data flows. Your data protection lead should sign off the final setup.",
    },
  },
  "business-automation/new-york": {
    intro:
      "New York teams move fast and cannot afford manual handoffs slowing them down. We build automations and AI agents that connect your sales, operations and finance tools, so work moves without chasing.",
    points: [
      ["Sales and ops handoffs", "Closed deals create projects, invoices and onboarding tasks automatically."],
      ["AI research and drafting", "Agents that prepare briefs, proposals and summaries for your team to review."],
      ["Measurable time saved", "Every automation tracked so you can see the hours it returns."],
    ],
    faq: {
      q: "How do you measure the value of automation?",
      a: "Before building, we time the current process. After launch, we track how often each automation runs, so you can see the hours saved each month.",
    },
  },
  "business-automation/chicago": {
    intro:
      "Chicago's logistics and manufacturing companies run on orders, shipments and paperwork. We automate order entry, shipment updates and invoicing, and we design AI tools with Illinois privacy law in mind.",
    points: [
      ["Order entry from email and PDF", "Purchase orders read automatically and entered into your ERP."],
      ["Shipment updates", "Customers notified at each stage without anyone sending emails by hand."],
      ["BIPA-aware design", "No biometric data collected without proper consent under Illinois's Biometric Information Privacy Act."],
    ],
    faq: {
      q: "Can AI read purchase orders and enter them into our system?",
      a: "Yes. We extract line items, quantities and prices from emailed POs and PDFs, check them against your catalogue and create orders, with anything unusual sent to a person to review.",
    },
  },
};
