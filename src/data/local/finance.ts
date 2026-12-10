import type { LocalCopy } from "./types";

/**
 * Accounting and tax × UAE city copy. Work is delivered with trusted
 * partners: never claim in-house accountants or registered tax agents.
 */
export const financeCopy: Record<string, LocalCopy> = {
  "bookkeeping-services/dubai": {
    intro:
      "Dubai businesses often run a mainland company, a free zone company and several bank accounts at once. We set up bookkeeping, delivered with trusted accounting partners, that keeps each entity clean and VAT-ready.",
    points: [
      ["Free zone and mainland", "Separate books for each entity, with intercompany transactions recorded properly."],
      ["Multi-currency banking", "AED, USD and other currency accounts reconciled every month."],
      ["Receipts without the chase", "Receipts captured from your phone or email and matched automatically."],
    ],
    faq: {
      q: "Do free zone companies in Dubai need bookkeeping?",
      a: "Yes. Free zone companies must keep proper accounting records, and they are also within the UAE corporate tax regime, so clean books matter even when tax at 0% may apply.",
    },
  },
  "bookkeeping-services/abu-dhabi": {
    intro:
      "Abu Dhabi contractors and government suppliers need books that hold up to client audits and lender reviews. We arrange bookkeeping with trusted accounting partners that keeps your records accurate and audit-ready.",
    points: [
      ["Project-level costing", "Costs and revenue tracked per contract, so you know which jobs make money."],
      ["Audit-ready records", "Supporting documents linked to every transaction."],
      ["ADGM and mainland entities", "Books kept to the requirements of the authority each company is registered with."],
    ],
    faq: {
      q: "Can you keep books for an ADGM company?",
      a: "Yes. Our partners keep books for ADGM and mainland companies, following each one's reporting requirements, with federal VAT and corporate tax applied where relevant.",
    },
  },
  "financial-reporting/dubai": {
    intro:
      "Dubai owners want to know their real profit and cash position without waiting until year end. We deliver monthly management reports, prepared with trusted accounting partners, that show it clearly.",
    points: [
      ["Monthly P&L and cash", "Profit, cash flow and balance sheet by the middle of the following month."],
      ["Entity and group view", "Reports for each company and the group as a whole."],
      ["Commentary, not just numbers", "A short note on what changed and what needs attention."],
    ],
    faq: {
      q: "When do we receive monthly reports?",
      a: "Typically within two to three weeks of month end, once bank statements and documents are in. The timing is agreed in your scope.",
    },
  },
  "financial-reporting/abu-dhabi": {
    intro:
      "Abu Dhabi companies report to boards, lenders and large clients who expect consistent numbers. We prepare monthly financial reports, with trusted accounting partners, that stand up to that scrutiny.",
    points: [
      ["Board-ready packs", "Consistent monthly packs with KPIs, variance analysis and commentary."],
      ["Budget vs actual", "Performance tracked against budget, with variances explained."],
      ["Lender and client reporting", "Reports formatted for covenant and contract requirements."],
    ],
    faq: {
      q: "Can you prepare reports for our bank or investors?",
      a: "Yes. Our partners prepare reports in the format lenders and investors ask for, from the same books used for management reporting.",
    },
  },
  "payroll-support/dubai": {
    intro:
      "Dubai payroll involves WPS salary transfers, end-of-service gratuity and frequent joiners and leavers. We run payroll support with trusted partners that gets everyone paid correctly and on time.",
    points: [
      ["WPS salary files", "Salary files prepared for the Wage Protection System where it applies to you."],
      ["Gratuity calculations", "End-of-service benefits calculated under UAE Labour Law."],
      ["Leave and final settlements", "Leave balances, deductions and final pay handled consistently."],
    ],
    faq: {
      q: "Do we need WPS for our Dubai company?",
      a: "Mainland companies registered with MOHRE generally must pay salaries through WPS. Some free zones have their own rules. Our partners confirm what applies to your company.",
    },
  },
  "payroll-support/abu-dhabi": {
    intro:
      "Abu Dhabi employers often have site teams, office staff and allowances that vary by role and project. We provide payroll support, with trusted partners, that handles that complexity accurately every month.",
    points: [
      ["Allowances and overtime", "Housing, transport and site allowances plus overtime calculated correctly."],
      ["Project cost allocation", "Payroll costs allocated to projects and cost centres."],
      ["Compliant records", "Payslips and records kept to UAE labour requirements."],
    ],
    faq: {
      q: "Can payroll costs be allocated to our projects?",
      a: "Yes. Payroll costs can be allocated to projects or cost centres each month, so project margins include true labour costs.",
    },
  },
  "corporate-tax-uae/dubai": {
    intro:
      "UAE corporate tax applies to Dubai mainland and free zone companies, with 9% on taxable profits above AED 375,000 and specific rules for free zone income. We arrange registration and filing support with trusted tax partners.",
    points: [
      ["Registration on EmaraTax", "Corporate tax registration completed through the FTA's EmaraTax portal."],
      ["Free zone assessment", "A review of whether your free zone income may qualify for the 0% rate."],
      ["Small Business Relief", "A check on whether you can elect Small Business Relief, available where revenue is AED 3 million or less."],
    ],
    faq: {
      q: "Does our Dubai free zone company need to register for corporate tax?",
      a: "Yes. Free zone companies must register even if they expect to pay 0% on qualifying income. Our tax partners assess whether you meet the qualifying conditions.",
    },
  },
  "corporate-tax-uae/abu-dhabi": {
    intro:
      "Abu Dhabi groups often have several entities, related-party transactions and complex structures. We arrange corporate tax support with trusted tax partners, including registration, group structuring and filing.",
    points: [
      ["Tax groups", "A review of whether forming a tax group would simplify filing."],
      ["Related-party transactions", "Transfer pricing documentation for transactions between related companies."],
      ["Filing on time", "Returns prepared and filed within nine months of your financial year end."],
    ],
    faq: {
      q: "Should our Abu Dhabi companies form a tax group?",
      a: "It can simplify filing and offset profits and losses, but there are ownership and other conditions. Our tax partners review your structure and recommend whether it makes sense.",
    },
  },
  "vat-services-uae/dubai": {
    intro:
      "Dubai's fast-moving trading, retail and services businesses often cross the VAT threshold sooner than expected. We arrange VAT registration and quarterly filing support with trusted tax partners.",
    points: [
      ["Threshold monitoring", "Taxable turnover watched against the AED 375,000 mandatory threshold."],
      ["Returns filed on time", "Returns submitted within 28 days of each period's end."],
      ["Designated zones", "Advice on how VAT applies to goods moving to and from designated free zones."],
    ],
    faq: {
      q: "When must a Dubai business register for VAT?",
      a: "Registration is mandatory when taxable supplies exceed AED 375,000 in the past 12 months or are expected to in the next 30 days. Voluntary registration is possible from AED 187,500.",
    },
  },
  "vat-services-uae/abu-dhabi": {
    intro:
      "Abu Dhabi suppliers to government and large organisations face strict invoicing requirements and long payment cycles. We arrange VAT support with trusted tax partners that keeps invoices correct and cash flow under control.",
    points: [
      ["Correct tax invoices", "Invoices that meet FTA requirements, so client finance teams accept them first time."],
      ["Input VAT recovery", "VAT on costs reclaimed fully and on time."],
      ["Government supplies", "Guidance on how VAT applies to supplies to government bodies."],
    ],
    faq: {
      q: "Can we reclaim VAT on our project costs?",
      a: "Generally, yes, for costs that relate to taxable supplies and have valid tax invoices. Our tax partners review your costs to make sure you recover what you are entitled to.",
    },
  },
};
