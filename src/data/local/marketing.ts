import type { LocalCopy } from "./types";

/** Unique copy for every marketing service × city page. */
export const marketingCopy: Record<string, LocalCopy> = {
  /* ---------------- Social media management ---------------- */
  "social-media-management/dubai": {
    intro:
      "Instagram and TikTok drive discovery in Dubai, LinkedIn drives B2B deals, and WhatsApp is where the conversation ends up. We run social media for Dubai brands across all three, in English and Arabic.",
    points: [
      ["Bilingual content calendars", "Posts planned in English and Arabic, timed for Ramadan, Eid, DSF and other key moments."],
      ["Reels and short video", "Short-form video planned, scripted and edited for the formats that reach new people."],
      ["DMs to WhatsApp", "Enquiries from comments and DMs moved to WhatsApp and tracked as leads."],
    ],
    faq: {
      q: "Do you create Arabic social media content?",
      a: "Yes. We plan and write Arabic content alongside English, adapted for tone and culture rather than translated word for word.",
    },
  },
  "social-media-management/abu-dhabi": {
    intro:
      "Abu Dhabi audiences respond to credible, considered content, especially in B2B, healthcare and education. We manage social media that builds reputation steadily rather than chasing trends.",
    points: [
      ["LinkedIn thought leadership", "Company and leadership content that builds credibility with corporate and government buyers."],
      ["Cultural calendar", "Content planned around UAE National Day, Ramadan and local events, with the right tone."],
      ["Approval workflows", "Content reviewed and approved by your team before anything goes live."],
    ],
    faq: {
      q: "Can you manage our executives' LinkedIn profiles?",
      a: "Yes. We draft posts in each leader's voice from short interviews, and nothing is published without their approval.",
    },
  },
  "social-media-management/riyadh": {
    intro:
      "Saudi Arabia has some of the world's most active Snapchat, X and TikTok audiences. We manage social media for Riyadh brands in Saudi Arabic, on the platforms where your customers actually spend time.",
    points: [
      ["Snapchat and X", "Platform choices based on Saudi usage, not habits imported from other markets."],
      ["Saudi dialect content", "Content written in a natural Saudi voice, not formal translations."],
      ["Seasonal campaigns", "Planning around Ramadan, Saudi National Day, Founding Day and Riyadh Season."],
    ],
    faq: {
      q: "Which social platforms matter most in Saudi Arabia?",
      a: "It depends on your audience, but Snapchat, TikTok, Instagram and X are all heavily used in Saudi Arabia, with LinkedIn for B2B. We recommend the mix after looking at your customers.",
    },
  },
  "social-media-management/doha": {
    intro:
      "Doha's audiences are international and image-conscious, and premium brands win on Instagram. We manage polished, bilingual social media for Qatar brands in hospitality, retail and professional services.",
    points: [
      ["Premium visual identity", "A consistent, high-end look across every post and story."],
      ["Event-led content", "Content planned around Qatar's busy calendar of sporting and cultural events."],
      ["Community management", "Comments and messages answered quickly and in the right tone."],
    ],
    faq: {
      q: "Do you handle comments and messages too?",
      a: "Yes. We manage community replies during agreed hours, and pass enquiries and complaints to your team with clear notes.",
    },
  },
  "social-media-management/mumbai": {
    intro:
      "Instagram Reels and YouTube Shorts drive discovery in India, and audiences reward relatable, fast-moving content. We manage social media for Mumbai brands that want reach and sales, not just likes.",
    points: [
      ["Reels-first strategy", "Short video planned around trends, hooks and your products."],
      ["Creator collaborations", "Micro-influencer partnerships with clear briefs and tracked results."],
      ["Hinglish when it fits", "Captions and scripts in the mix of English and Hindi your audience speaks."],
    ],
    faq: {
      q: "Do you work with influencers in India?",
      a: "Yes. We shortlist micro-creators who fit your brand, agree briefs and track results with unique codes or links, so you know what each collaboration delivers.",
    },
  },
  "social-media-management/london": {
    intro:
      "London audiences are sceptical of hard selling, and LinkedIn and Instagram reward brands with a clear point of view. We manage social media that builds a recognisable London brand voice.",
    points: [
      ["Distinct brand voice", "A tone of voice guide so every post sounds like you."],
      ["LinkedIn for B2B", "Company and founder content for professional services and agencies."],
      ["ASA-aware content", "Ads and influencer posts labelled to UK advertising standards."],
    ],
    faq: {
      q: "How do you keep influencer posts compliant in the UK?",
      a: "We follow ASA and CMA guidance: paid partnerships clearly labelled with #ad and accurate claims. We brief creators on these rules before they post.",
    },
  },
  "social-media-management/new-york": {
    intro:
      "New York is crowded, and social media there rewards speed, personality and a clear niche. We manage social media for New York brands that want to stand out in a feed full of competitors.",
    points: [
      ["Niche positioning", "Content that owns a clear angle rather than copying competitors."],
      ["Fast turnaround", "Reactive content when something relevant happens in your industry."],
      ["Paid amplification", "Best-performing posts boosted to the right New York audiences."],
    ],
    faq: {
      q: "Do you run paid social as well?",
      a: "Yes. We boost proven organic posts and run Meta, LinkedIn and TikTok campaigns, with budgets and targets agreed upfront.",
    },
  },
  "social-media-management/chicago": {
    intro:
      "For Chicago B2B companies, social media is less about going viral and more about staying visible to buyers and recruits. We manage LinkedIn and Facebook content that does exactly that.",
    points: [
      ["LinkedIn for industry buyers", "Case studies, project updates and expertise posts for procurement and operations audiences."],
      ["Recruiting content", "Culture and team content that helps you hire in a tight labour market."],
      ["Local community", "Content that connects you with Chicago neighbourhoods and local customers."],
    ],
    faq: {
      q: "Is social media worth it for a B2B manufacturer?",
      a: "Usually, yes, on LinkedIn. Buyers check suppliers there, and consistent posts keep you visible between orders. It also helps with recruiting.",
    },
  },

  /* ---------------- SEO ---------------- */
  "seo-services/dubai": {
    intro:
      "Dubai search results are among the most competitive in the region, in both English and Arabic. We run SEO for Dubai businesses that combines technical fixes, local pages and content that earns rankings.",
    points: [
      ["English and Arabic keywords", "Separate keyword research for each language, because people search differently."],
      ["Google Business Profile", "Optimised profiles and reviews for 'near me' and map searches in each community."],
      ["Area-level pages", "Pages for areas such as Business Bay, JLT or Dubai Marina, where it makes sense for your business."],
    ],
    faq: {
      q: "How long does SEO take in Dubai?",
      a: "Most businesses see early movement in three to four months and stronger results in six to twelve, depending on competition and how much content the site already has.",
    },
  },
  "seo-services/abu-dhabi": {
    intro:
      "Abu Dhabi search is less crowded than Dubai's, which gives well-optimised businesses a real advantage. We run SEO that wins visibility for Abu Dhabi searches in English and Arabic.",
    points: [
      ["City-specific targeting", "Pages and keywords for Abu Dhabi rather than generic UAE terms dominated by Dubai."],
      ["Arabic content gaps", "Arabic topics where competitors have little content, so you can rank faster."],
      ["Trust signals", "Reviews, certifications and structured data that help B2B and healthcare rankings."],
    ],
    faq: {
      q: "Is SEO easier in Abu Dhabi than in Dubai?",
      a: "Often, yes. Many Abu Dhabi searches have fewer strong competitors, especially in Arabic, so good technical SEO and content can rank faster.",
    },
  },
  "seo-services/riyadh": {
    intro:
      "Most Saudi searches happen in Arabic, often in local dialect, and many sites still target English only. We run Arabic-first SEO for Riyadh businesses that captures that demand.",
    points: [
      ["Saudi Arabic keywords", "Research in Saudi dialect and Modern Standard Arabic, because the phrasing differs."],
      ["Arabic technical SEO", "Correct hreflang, RTL markup and Arabic URLs where they help."],
      ["Local listings", "Google Business Profile for Riyadh and other Saudi cities you serve."],
    ],
    faq: {
      q: "Should our Saudi SEO focus on Arabic or English?",
      a: "For most businesses, Arabic first. English still matters for some B2B and expatriate audiences, so we usually target both with separate pages.",
    },
  },
  "seo-services/doha": {
    intro:
      "Qatar's search market is small but valuable, and many competitors barely invest in SEO. We help Doha businesses claim the searches that matter, in English and Arabic.",
    points: [
      ["Low-competition opportunities", "Keywords where a well-built page can rank quickly."],
      ["Bilingual content", "Key pages written for English and Arabic searchers."],
      ["Maps and reviews", "Google Business Profile and review strategy for local visibility."],
    ],
    faq: {
      q: "Is the Doha market big enough for SEO to be worth it?",
      a: "Search volumes are smaller than in Dubai, but competition is also lighter and each lead is often valuable. For many Doha businesses SEO pays back well.",
    },
  },
  "seo-services/mumbai": {
    intro:
      "Indian search is mobile, fast-growing and increasingly voice-led, with queries in English, Hindi and a mix of both. We run SEO for Mumbai businesses that captures demand across Mumbai and India.",
    points: [
      ["Mobile and voice search", "Content structured for spoken, question-style searches on phones."],
      ["Hinglish and Hindi queries", "Keyword research that includes how people really search in India."],
      ["Mumbai and national reach", "Local pages for Mumbai areas and national pages for wider demand."],
    ],
    faq: {
      q: "Can you do SEO for all of India, not just Mumbai?",
      a: "Yes. We build national pages for India-wide demand and local pages for Mumbai and other cities where you have customers.",
    },
  },
  "seo-services/london": {
    intro:
      "London search results are intensely competitive, and the map pack changes from one borough to the next. We run technical, content and local SEO for London businesses that want to rank where their customers are.",
    points: [
      ["Borough-level local SEO", "Pages and listings for the areas you actually serve."],
      ["Technical health", "Core Web Vitals, crawl issues and structured data fixed first."],
      ["Digital PR links", "Coverage and links from relevant UK publications."],
    ],
    faq: {
      q: "Can you get us into the London map results?",
      a: "We optimise your Google Business Profile, reviews, citations and local pages, which are the main factors for map rankings. Results depend on your location and competition.",
    },
  },
  "seo-services/new-york": {
    intro:
      "Ranking in New York means competing with national brands and well-funded local firms. We run SEO for New York businesses that focuses on the searches with real buying intent.",
    points: [
      ["High-intent keywords", "Service and comparison searches that lead to enquiries, not just traffic."],
      ["Neighbourhood pages", "Manhattan, Brooklyn and other boroughs where location matters to buyers."],
      ["Authority building", "Expert content and links that help you compete with bigger brands."],
    ],
    faq: {
      q: "How do you compete with big brands in New York search?",
      a: "By targeting specific, high-intent searches big brands ignore, building expert content and earning relevant links. It is a focused approach rather than chasing broad terms.",
    },
  },
  "seo-services/chicago": {
    intro:
      "Chicago B2B buyers search for specific capabilities, materials and services, often with location attached. We run SEO that puts Chicago companies in front of those buyers.",
    points: [
      ["Capability keywords", "Pages for each service, material and industry you work with."],
      ["Chicagoland coverage", "Visibility across the city and suburbs such as Naperville and Schaumburg."],
      ["RFQ conversions", "SEO measured by quote requests, not just traffic."],
    ],
    faq: {
      q: "Does SEO work for industrial and B2B companies?",
      a: "Yes. B2B buyers research online before contacting suppliers, and specific capability searches have strong intent even when volumes are small.",
    },
  },

  /* ---------------- Branding and design ---------------- */
  "branding-and-design/dubai": {
    intro:
      "Dubai is full of new brands competing for attention, and many look the same. We create brand identities for Dubai businesses that stand out and work in both English and Arabic.",
    points: [
      ["Bilingual logos", "Wordmarks and logos designed to work in Latin and Arabic scripts together."],
      ["Premium positioning", "Visual identities that support premium pricing in a crowded market."],
      ["Ready for every channel", "Social templates, signage and pitch deck styles delivered with the brand."],
    ],
    faq: {
      q: "Can you design an Arabic version of our logo?",
      a: "Yes. We design Arabic wordmarks that match the character of the English logo, rather than simply typing the name in an Arabic font.",
    },
  },
  "branding-and-design/abu-dhabi": {
    intro:
      "Abu Dhabi buyers favour brands that look established and trustworthy. We create identities, company profiles and tender documents that present your business with authority.",
    points: [
      ["Corporate identity", "Logos, typography and colour systems with a confident, established feel."],
      ["Company profiles", "Designed capability documents for procurement and partners."],
      ["Bid and tender design", "Consistent templates that make submissions look professional."],
    ],
    faq: {
      q: "Do you design company profiles for tenders?",
      a: "Yes. We write and design company profiles and capability statements, and provide editable templates your team can reuse for each bid.",
    },
  },
  "branding-and-design/riyadh": {
    intro:
      "Saudi brands are redefining themselves with confidence, and identities that respect local culture are winning. We create Arabic-first brands for Riyadh businesses with a modern, regional voice.",
    points: [
      ["Arabic-first identity", "Logos and type systems led by Arabic letterforms."],
      ["Cultural fit", "Colours, imagery and tone that resonate with Saudi audiences."],
      ["Bilingual brand guidelines", "Rules for using the brand in Arabic and English."],
    ],
    faq: {
      q: "Do you understand Saudi cultural expectations in design?",
      a: "We research your audience, review local competitors and test directions with your team, so the brand feels right for Saudi customers rather than imported.",
    },
  },
  "branding-and-design/doha": {
    intro:
      "Doha brands in hospitality, retail and services compete on perceived quality. We create refined, premium identities for Qatar businesses that look as good as the experience they offer.",
    points: [
      ["Premium identity design", "Logos, palettes and type with a refined, high-end feel."],
      ["Hospitality and retail touchpoints", "Menus, packaging, signage and uniforms designed as one system."],
      ["Bilingual by design", "English and Arabic applications planned from the start."],
    ],
    faq: {
      q: "Can you design packaging and signage too?",
      a: "Yes. We design packaging, signage and printed materials, and prepare print-ready files for your local suppliers.",
    },
  },
  "branding-and-design/mumbai": {
    intro:
      "Indian D2C brands launch every day, and the ones that win look distinct on a crowded Instagram feed and a marketplace listing. We create brands for Mumbai businesses that stand out on both.",
    points: [
      ["D2C brand systems", "Logos, packaging and social styles that work at thumbnail size."],
      ["Marketplace-ready", "Product listings and A+ content designs for Amazon India and Flipkart."],
      ["Fast, cost-effective", "Clear scopes and timelines that suit lean startup budgets."],
    ],
    faq: {
      q: "Can you design our Amazon A+ content?",
      a: "Yes. We design listing images and A+ content that match your brand, sized to marketplace requirements.",
    },
  },
  "branding-and-design/london": {
    intro:
      "London is home to some of the world's best design studios, so buyers there notice good branding. We create considered identities for London businesses, from startups to established firms ready for a refresh.",
    points: [
      ["Strategy before visuals", "Positioning, audience and messaging defined before any design begins."],
      ["Rebrands without losing equity", "Refreshes that keep what customers recognise and fix what holds you back."],
      ["Complete guidelines", "A clear brand book your team and suppliers can follow."],
    ],
    faq: {
      q: "Do you do rebrands as well as new brands?",
      a: "Yes. For rebrands we audit what is working first, so we keep recognisable elements and change what is holding you back.",
    },
  },
  "branding-and-design/new-york": {
    intro:
      "In New York, a brand has seconds to communicate what you do and why it matters. We create sharp, distinctive identities for New York businesses that make that moment count.",
    points: [
      ["Positioning that cuts through", "A clear message and visual idea that separates you from competitors."],
      ["Digital-first identity", "Brands designed to work on screens, from favicons to social and web."],
      ["Launch assets", "Website, deck and social templates ready for launch day."],
    ],
    faq: {
      q: "How long does a brand identity take?",
      a: "Usually four to eight weeks, covering strategy, design rounds and final guidelines. We agree milestones upfront in a fixed scope.",
    },
  },
  "branding-and-design/chicago": {
    intro:
      "Many Chicago companies have grown for decades on reputation, but their brand has not kept up. We modernise identities for Chicago B2B and family businesses without losing the trust they have earned.",
    points: [
      ["Modernise, do not erase", "Updates that keep your heritage and fix dated elements."],
      ["Sales collateral", "Brochures, spec sheets and trade show graphics that reps actually use."],
      ["Vehicle and site branding", "Fleet, uniforms and signage designs that are consistent across locations."],
    ],
    faq: {
      q: "Can you refresh our brand without confusing existing customers?",
      a: "Yes. We keep recognisable elements such as name, colour or symbol and update the rest, then help you roll it out in stages.",
    },
  },

  /* ---------------- Lead generation ---------------- */
  "lead-generation/dubai": {
    intro:
      "Dubai lead generation runs on Meta, Google and LinkedIn ads, landing pages and fast WhatsApp follow-up. We build lead systems for Dubai businesses that deliver qualified enquiries, not just form fills.",
    points: [
      ["Meta and Google campaigns", "Campaigns in English and Arabic, targeted by area, nationality and interest."],
      ["Instant WhatsApp follow-up", "Leads contacted within minutes, which makes a large difference to conversion."],
      ["Lead quality scoring", "Leads scored and filtered so your sales team focuses on the best ones."],
    ],
    faq: {
      q: "How quickly can we get leads in Dubai?",
      a: "Paid campaigns can start generating enquiries within the first one to two weeks. The first month is mainly about testing and improving lead quality.",
    },
  },
  "lead-generation/abu-dhabi": {
    intro:
      "Abu Dhabi B2B deals are often large, slow and relationship-led. We run targeted lead generation that opens conversations with the right organisations and decision makers.",
    points: [
      ["Account-based targeting", "Campaigns aimed at a defined list of target organisations."],
      ["LinkedIn outreach", "Personalised outreach to decision makers, sent in your name."],
      ["Event follow-up", "Structured follow-up after exhibitions and industry events."],
    ],
    faq: {
      q: "Does LinkedIn outreach work for Abu Dhabi B2B?",
      a: "It does when it is targeted and personal. We keep volumes modest, write for each sector and stop as soon as someone is not interested.",
    },
  },
  "lead-generation/riyadh": {
    intro:
      "Saudi demand is growing fast across sectors, and the businesses that respond quickest win. We run Arabic and English lead generation for Riyadh companies on the platforms Saudi buyers use.",
    points: [
      ["Snapchat and X ads", "Campaigns on platforms with strong Saudi audiences, alongside Google and Meta."],
      ["Arabic landing pages", "Landing pages written for Saudi buyers, not translated from English."],
      ["Fast response flows", "Instant replies on WhatsApp and call-backs within minutes."],
    ],
    faq: {
      q: "Do Snapchat ads work for Saudi businesses?",
      a: "For many consumer businesses, yes. Snapchat has a large, active audience in Saudi Arabia. We test it against Google, Meta and TikTok and move budget to what performs.",
    },
  },
  "lead-generation/doha": {
    intro:
      "Doha's market is relationship-driven and every qualified lead is valuable. We run focused lead generation for Qatar businesses that brings in fewer, better enquiries.",
    points: [
      ["Precise targeting", "Campaigns aimed at the specific audiences and sectors you serve in Qatar."],
      ["High-converting landing pages", "Bilingual pages built for one offer and one action."],
      ["Lead nurturing", "Emails and messages that keep warm leads engaged until they are ready."],
    ],
    faq: {
      q: "What budget do we need for lead generation in Qatar?",
      a: "It depends on your sector and goals. We recommend a test budget after the first call and only scale once cost per lead and lead quality are proven.",
    },
  },
  "lead-generation/mumbai": {
    intro:
      "Indian lead generation is high volume and price-sensitive, so quality control matters as much as cost per lead. We run campaigns for Mumbai businesses that filter out junk leads before they reach sales.",
    points: [
      ["Meta and Google lead ads", "Campaigns tuned for lead quality, not just low cost."],
      ["Verification steps", "OTP checks and qualifying questions that cut fake and low-intent leads."],
      ["CRM and WhatsApp routing", "Leads assigned instantly and contacted on WhatsApp."],
    ],
    faq: {
      q: "How do you reduce fake leads?",
      a: "We add qualifying questions, phone verification and higher-intent ad formats, then track which campaigns produce real sales and shift budget there.",
    },
  },
  "lead-generation/london": {
    intro:
      "UK lead generation has to respect GDPR and PECR, especially for email outreach. We run compliant lead generation for London businesses that brings in qualified B2B and consumer enquiries.",
    points: [
      ["Compliant outreach", "B2B outreach and email marketing set up to UK GDPR and PECR rules."],
      ["LinkedIn and Google Ads", "Campaigns for professional services and high-value B2B offers."],
      ["Content offers", "Guides, calculators and webinars that attract the right prospects."],
    ],
    faq: {
      q: "Is cold email legal in the UK?",
      a: "B2B email to corporate addresses is generally allowed under PECR with a clear opt-out and a legitimate interest basis, but rules for sole traders and consumers are stricter. We set campaigns up accordingly.",
    },
  },
  "lead-generation/new-york": {
    intro:
      "Cost per click in New York is among the highest in the US, so wasted spend hurts. We run lead generation for New York businesses that tracks every dollar from ad to closed deal.",
    points: [
      ["Closed-loop tracking", "Ads connected to CRM outcomes, so you optimise for revenue, not clicks."],
      ["Landing page testing", "Continuous tests on headlines, offers and forms."],
      ["Multi-channel outreach", "Paid search, LinkedIn and email working together."],
    ],
    faq: {
      q: "How do you keep cost per lead down in an expensive market?",
      a: "By targeting high-intent searches, excluding poor-fit audiences, testing landing pages and optimising for leads that become customers rather than cheap form fills.",
    },
  },
  "lead-generation/chicago": {
    intro:
      "Chicago B2B companies often rely on referrals and trade shows for new business. We add a predictable pipeline with search, LinkedIn and outbound campaigns aimed at Midwest buyers.",
    points: [
      ["Predictable pipeline", "A steady flow of qualified B2B leads alongside referrals."],
      ["Industrial and logistics targeting", "Campaigns aimed at procurement, operations and plant managers."],
      ["Trade show amplification", "Campaigns before and after shows to book meetings and follow up."],
    ],
    faq: {
      q: "Can lead generation work for niche B2B services?",
      a: "Yes. Niche services often do well because targeting is precise and competition for those buyers is lighter. We start with a small test and scale what works.",
    },
  },
};
