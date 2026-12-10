import type { Specialism } from "./types";

/**
 * Accounting and tax specialisms. Delivered with trusted partners:
 * never claim in-house accountants or registered tax agents.
 */
export const financeSpecialisms: Specialism[] = [
  /* Bookkeeping */
  {
    slug: "cloud-accounting-setup",
    parent: "bookkeeping-services",
    name: "Cloud accounting setup",
    tagline: "Xero, QuickBooks or Zoho Books set up right",
    metaTitle: "Cloud Accounting Setup: Xero, QuickBooks & Zoho Books UAE",
    metaDescription: "Set up Xero, QuickBooks or Zoho Books properly for your UAE business: chart of accounts, VAT settings, bank feeds and integrations.",
    h1: "Cloud accounting setup done right the first time",
    intro: "A badly set up accounting system creates months of clean-up later. We arrange setup with trusted accounting partners, with the chart of accounts, VAT and bank feeds configured for your business.",
    features: [
      ["Chart of accounts", "Structured for your business and UAE reporting needs."],
      ["VAT configuration", "Tax rates and codes set up for UAE VAT."],
      ["Bank feeds and apps", "Bank feeds, receipt capture and sales tools connected."],
    ],
    faqs: [
      { q: "Which accounting software is best in the UAE?", a: "Xero, QuickBooks and Zoho Books are all widely used and support UAE VAT. The best choice depends on your size, industry and integrations." },
      { q: "Can you move us off spreadsheets?", a: "Yes. Opening balances and recent transactions are migrated as part of setup." },
    ],
  },
  {
    slug: "accounts-payable-receivable",
    parent: "bookkeeping-services",
    name: "Payables and receivables",
    tagline: "Bills paid on time, invoices chased",
    metaTitle: "Accounts Payable & Receivable Services in the UAE",
    metaDescription: "Outsourced accounts payable and receivable for UAE businesses: supplier bills, customer invoicing, payment reminders and ageing reports.",
    h1: "Accounts payable and receivable, handled",
    intro: "Late customer payments and missed supplier bills both hurt cash flow. With trusted accounting partners, we manage invoicing, reminders and supplier payments on a set routine.",
    features: [
      ["Customer invoicing", "VAT-correct invoices issued on time."],
      ["Payment reminders", "Polite, consistent reminders on overdue invoices."],
      ["Supplier bills", "Bills recorded, approved and scheduled for payment."],
    ],
    faqs: [
      { q: "Do you chase customers for payment?", a: "Reminders are sent on an agreed schedule. Escalation to you happens before anything firmer." },
      { q: "Who approves supplier payments?", a: "You always approve payments. Bills are prepared and scheduled for your sign-off." },
    ],
  },
  {
    slug: "bank-reconciliation",
    parent: "bookkeeping-services",
    name: "Bank reconciliation",
    tagline: "Every account matched every month",
    metaTitle: "Bank Reconciliation Services for UAE Businesses",
    metaDescription: "Monthly bank and card reconciliation across AED and foreign currency accounts, with unexplained items flagged and resolved.",
    h1: "Monthly bank reconciliation you can rely on",
    intro: "Unreconciled accounts hide errors, fraud and missing income. With trusted accounting partners, we reconcile every bank, card and payment account each month.",
    features: [
      ["All accounts", "Bank, card, payment gateway and petty cash accounts."],
      ["Multi-currency", "AED, USD and other currency accounts matched correctly."],
      ["Exceptions flagged", "Unexplained items listed for you to clarify."],
    ],
    faqs: [
      { q: "How far behind can you catch up?", a: "Catch-up work for past months or years can be arranged before monthly work starts." },
      { q: "Do you need access to our bank?", a: "Read-only bank feeds or statements are enough. No payment access is needed." },
    ],
  },

  /* Financial reporting */
  {
    slug: "management-accounts",
    parent: "financial-reporting",
    name: "Management accounts",
    tagline: "Monthly P&L, balance sheet and commentary",
    metaTitle: "Monthly Management Accounts for UAE SMEs",
    metaDescription: "Monthly management accounts for UAE businesses: P&L, balance sheet, cash flow, KPIs and plain-English commentary.",
    h1: "Monthly management accounts in plain English",
    intro: "Management accounts tell you how the business is really doing each month. With trusted accounting partners, we deliver clear monthly packs with commentary you can act on.",
    features: [
      ["Core statements", "P&L, balance sheet and cash flow every month."],
      ["KPIs", "The handful of numbers that matter for your business."],
      ["Commentary", "A short summary of what changed and why."],
    ],
    faqs: [
      { q: "How soon after month end are reports ready?", a: "Typically within two to three weeks, once statements and documents are received." },
      { q: "Can reports be split by branch?", a: "Yes, by branch, entity, project or product line." },
    ],
  },
  {
    slug: "cash-flow-forecasting",
    parent: "financial-reporting",
    name: "Cash flow forecasting",
    tagline: "See cash shortfalls months ahead",
    metaTitle: "Cash Flow Forecasting Services for Growing Businesses",
    metaDescription: "Rolling 13-week and 12-month cash flow forecasts that show shortfalls early and help you plan hiring, stock and growth.",
    h1: "Cash flow forecasting that shows problems early",
    intro: "Profitable businesses still fail when cash runs out. With trusted accounting partners, we build rolling cash flow forecasts that show shortfalls weeks or months ahead.",
    features: [
      ["13-week forecast", "Week-by-week cash view for short-term decisions."],
      ["12-month outlook", "Plan hiring, stock and investment with confidence."],
      ["Scenarios", "See the effect of late payments or new contracts."],
    ],
    faqs: [
      { q: "How often is the forecast updated?", a: "Usually monthly, or weekly when cash is tight." },
      { q: "Can the forecast support a bank loan?", a: "Yes. Forecasts can be prepared in the format lenders expect." },
    ],
  },
  {
    slug: "budgeting",
    parent: "financial-reporting",
    name: "Budgeting and variance analysis",
    tagline: "Annual budgets tracked month by month",
    metaTitle: "Budgeting & Variance Analysis Services",
    metaDescription: "Annual budgets built with your team and tracked monthly, with variance analysis that explains where and why you are off plan.",
    h1: "Budgets you track, not just write",
    intro: "A budget only helps if you compare it to reality every month. With trusted accounting partners, we build your annual budget and report variances with clear explanations.",
    features: [
      ["Annual budget", "Built with your team from realistic assumptions."],
      ["Monthly variance", "Actual vs budget with the reasons behind each gap."],
      ["Reforecasting", "Updated outlooks when circumstances change."],
    ],
    faqs: [
      { q: "Do we need a budget as a small business?", a: "Even a simple budget helps you spot overspending and plan cash. It does not need to be complex." },
      { q: "Can you budget per department?", a: "Yes, by department, branch or project." },
    ],
  },

  /* Payroll */
  {
    slug: "wps-payroll",
    parent: "payroll-support",
    name: "WPS payroll",
    tagline: "Salary files prepared for the Wage Protection System",
    metaTitle: "WPS Payroll Services in the UAE: Salary File Preparation",
    metaDescription: "WPS payroll support for UAE employers: monthly salary calculations and SIF files prepared for payment through your bank or exchange house.",
    h1: "WPS payroll, prepared accurately every month",
    intro: "Late or incorrect WPS payments can lead to penalties and work permit restrictions. With trusted payroll partners, we prepare accurate salary calculations and WPS files every month.",
    features: [
      ["Salary calculations", "Basic, allowances, overtime and deductions calculated correctly."],
      ["SIF file preparation", "Salary information files ready for your bank or exchange house."],
      ["Payslips", "Clear payslips issued to every employee."],
    ],
    faqs: [
      { q: "Is WPS mandatory for our company?", a: "Most mainland companies registered with MOHRE must use WPS. Some free zones have their own rules, which are confirmed for your company." },
      { q: "Do you make the salary payments?", a: "No. Files are prepared for you to submit through your bank or agent, so payment control stays with you." },
    ],
  },
  {
    slug: "end-of-service-gratuity",
    parent: "payroll-support",
    name: "End-of-service gratuity",
    tagline: "Gratuity calculated and accrued correctly",
    metaTitle: "End of Service Gratuity Calculation UAE",
    metaDescription: "End-of-service gratuity calculations under UAE Labour Law, plus monthly accruals so the liability is always on your books.",
    h1: "End-of-service gratuity calculated correctly",
    intro: "Gratuity is a significant liability that many businesses only calculate when someone leaves. With trusted payroll partners, we calculate it correctly and accrue it every month.",
    features: [
      ["Accurate calculations", "Based on basic salary and service length under UAE Labour Law."],
      ["Monthly accruals", "The liability recorded in your accounts every month."],
      ["Leaver settlements", "Gratuity included in final settlement statements."],
    ],
    faqs: [
      { q: "How is UAE gratuity calculated?", a: "Generally 21 days' basic salary per year for the first five years and 30 days per year after, subject to the law's conditions and caps. Each case is checked against current rules." },
      { q: "Do free zone employees get gratuity?", a: "Most free zones follow similar rules, and some, such as DIFC, use savings schemes instead. The applicable rules are confirmed for your company." },
    ],
  },
  {
    slug: "leave-and-final-settlement",
    parent: "payroll-support",
    name: "Leave and final settlements",
    tagline: "Leave balances and leaver pay handled",
    metaTitle: "Leave Tracking & Final Settlement Calculation UAE",
    metaDescription: "Leave balance tracking and final settlement calculations for UAE employers: unused leave, notice pay, gratuity and deductions.",
    h1: "Leave tracking and final settlements without disputes",
    intro: "Errors in leave balances and final pay cause disputes and complaints. With trusted payroll partners, we track leave and prepare clear final settlement statements.",
    features: [
      ["Leave balances", "Annual, sick and other leave tracked per employee."],
      ["Final settlement statements", "Unused leave, notice, gratuity and deductions itemised."],
      ["Clear records", "Documentation that supports you if questions arise."],
    ],
    faqs: [
      { q: "Is unused leave paid out on exit?", a: "Generally, yes, under UAE Labour Law. The amount is calculated in the final settlement." },
      { q: "How quickly can a settlement be prepared?", a: "Usually within a few working days of receiving the leaver's details." },
    ],
  },

  /* Corporate tax */
  {
    slug: "corporate-tax-registration",
    parent: "corporate-tax-uae",
    name: "Corporate tax registration",
    tagline: "Registered on EmaraTax before the deadline",
    metaTitle: "UAE Corporate Tax Registration Service (EmaraTax)",
    metaDescription: "UAE corporate tax registration through EmaraTax, with document preparation and deadline tracking, delivered with trusted tax partners.",
    h1: "UAE corporate tax registration, done on time",
    intro: "Every UAE company, including free zone companies, must register for corporate tax, and late registration attracts a penalty. With trusted tax partners, we prepare and complete your registration.",
    features: [
      ["Document preparation", "Licences, ownership and financial details gathered and checked."],
      ["EmaraTax submission", "Registration completed on the FTA portal."],
      ["Deadline tracking", "Your registration and filing deadlines recorded and reminded."],
    ],
    faqs: [
      { q: "Do dormant or small companies need to register?", a: "In most cases, yes. Registration is required even if no tax is due. Your situation is checked individually." },
      { q: "What is the penalty for late registration?", a: "The FTA can apply an administrative penalty for late registration, currently AED 10,000, so registering on time matters." },
    ],
  },
  {
    slug: "corporate-tax-filing",
    parent: "corporate-tax-uae",
    name: "Corporate tax return filing",
    tagline: "Returns prepared and filed within nine months",
    metaTitle: "UAE Corporate Tax Return Filing Services",
    metaDescription: "UAE corporate tax return preparation and filing, including taxable income adjustments and Small Business Relief elections, with trusted tax partners.",
    h1: "Corporate tax return filing without last-minute stress",
    intro: "Corporate tax returns are due within nine months of your financial year end. With trusted tax partners, we prepare the adjustments, check reliefs and file on time.",
    features: [
      ["Taxable income adjustments", "Accounting profit adjusted for non-deductible items."],
      ["Relief checks", "Small Business Relief and other reliefs reviewed."],
      ["Filing and payment", "Return filed and payment amount confirmed before the deadline."],
    ],
    faqs: [
      { q: "Do we need audited financial statements?", a: "Some businesses do, depending on revenue and status, such as Qualifying Free Zone Persons. Your requirement is confirmed early." },
      { q: "Can we elect Small Business Relief?", a: "Resident businesses with revenue of AED 3 million or less in the relevant periods may elect it, subject to conditions." },
    ],
  },
  {
    slug: "free-zone-corporate-tax",
    parent: "corporate-tax-uae",
    name: "Free zone corporate tax",
    tagline: "Qualifying Free Zone Person assessment",
    metaTitle: "Free Zone Corporate Tax UAE: Qualifying Income Review",
    metaDescription: "Review whether your free zone company is a Qualifying Free Zone Person and which income can benefit from the 0% corporate tax rate.",
    h1: "Free zone corporate tax: protect your 0% rate",
    intro: "Free zone companies can pay 0% on qualifying income, but only if they meet strict conditions. With trusted tax partners, we review your activities and income against those conditions.",
    features: [
      ["Qualifying status review", "Substance, activities and income checked against the rules."],
      ["Income split", "Qualifying and non-qualifying income separated correctly."],
      ["De minimis monitoring", "Non-qualifying income watched against the limits."],
    ],
    faqs: [
      { q: "Do all free zone companies pay 0%?", a: "No. Only Qualifying Free Zone Persons pay 0% on qualifying income. Other income is taxed at 9% above the threshold." },
      { q: "What happens if we lose qualifying status?", a: "You can be taxed at standard rates for that period and the following four tax periods, so it is worth reviewing early." },
    ],
  },

  /* VAT */
  {
    slug: "vat-registration",
    parent: "vat-services-uae",
    name: "VAT registration",
    tagline: "Registered when you cross the threshold",
    metaTitle: "UAE VAT Registration Service: Mandatory & Voluntary",
    metaDescription: "UAE VAT registration for businesses crossing AED 375,000 or registering voluntarily from AED 187,500, delivered with trusted tax partners.",
    h1: "UAE VAT registration, handled correctly",
    intro: "Businesses must register for VAT within 30 days of crossing the mandatory threshold. With trusted tax partners, we check your turnover, prepare documents and complete registration.",
    features: [
      ["Threshold check", "Turnover reviewed against the AED 375,000 and AED 187,500 thresholds."],
      ["Document preparation", "Licences, turnover evidence and bank details prepared."],
      ["Post-registration setup", "Invoices and accounting updated for VAT from day one."],
    ],
    faqs: [
      { q: "Should we register voluntarily?", a: "Voluntary registration lets you reclaim input VAT and can build credibility, but it adds filing obligations. The trade-off is reviewed for your business." },
      { q: "How long does VAT registration take?", a: "The FTA usually processes applications within a few weeks, if documents are complete." },
    ],
  },
  {
    slug: "vat-return-filing",
    parent: "vat-services-uae",
    name: "VAT return filing",
    tagline: "Quarterly returns filed within 28 days",
    metaTitle: "UAE VAT Return Filing Services",
    metaDescription: "Quarterly or monthly UAE VAT returns prepared, reviewed and filed within 28 days of period end, with input VAT recovery checks.",
    h1: "VAT return filing on time, every time",
    intro: "VAT returns are due 28 days after each period ends, and errors attract penalties. With trusted tax partners, we prepare, review and file your returns on schedule.",
    features: [
      ["Return preparation", "Sales and purchases reviewed and categorised correctly."],
      ["Input VAT checks", "Only valid, recoverable VAT claimed."],
      ["Filing and reminders", "Returns filed before the deadline, with payment reminders."],
    ],
    faqs: [
      { q: "What if we made a mistake in a past return?", a: "Errors can be corrected through a voluntary disclosure or the next return, depending on the amount. The right route is advised for each case." },
      { q: "Do you need our accounting system access?", a: "Read access or reports from your system are enough to prepare returns." },
    ],
  },
  {
    slug: "vat-health-check",
    parent: "vat-services-uae",
    name: "VAT health check",
    tagline: "Find and fix VAT errors before the FTA does",
    metaTitle: "UAE VAT Health Check & Compliance Review",
    metaDescription: "A UAE VAT health check reviewing invoices, returns and treatments to find errors and missed recoveries before an FTA audit.",
    h1: "VAT health check: fix issues before an audit",
    intro: "Small VAT mistakes repeated every quarter can add up to large penalties. With trusted tax partners, we review your invoices, returns and VAT treatments to find and fix issues early.",
    features: [
      ["Invoice review", "Tax invoices checked against FTA requirements."],
      ["Treatment review", "Zero-rated, exempt and out-of-scope supplies checked."],
      ["Recovery opportunities", "Input VAT you may have missed identified."],
    ],
    faqs: [
      { q: "How often should we do a VAT health check?", a: "Once a year, or after major changes such as new products, markets or systems." },
      { q: "Will a health check trigger an FTA audit?", a: "No. It is a private review. Any corrections are made through the normal disclosure process if needed." },
    ],
  },
];
