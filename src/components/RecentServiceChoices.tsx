export const recentServiceGroups = [
  {
    title: "UAE business services",
    href: "/uae-business-services",
    options: [
      { id: "business-space", label: "Business space", summary: "Compare workspace options with a trusted partner." },
      { id: "business-setup", label: "Business setup", summary: "Discuss mainland or free-zone setup with a trusted partner." },
      { id: "golden-visa", label: "Golden Visa partner introduction", summary: "Meet a trusted partner to discuss preparation. The government authority decides eligibility and approval." },
      { id: "investment-plans", label: "Investment provider introduction", summary: "Request a provider introduction. Aethyl does not give investment advice or accept funds." },
    ],
  },
  {
    title: "ELV & fiber services",
    href: "/elv-and-fiber-services",
    options: [
      { id: "cctv", label: "CCTV", summary: "Discuss site coverage, recording needs and handover with a trusted partner." },
      { id: "access-control", label: "Access control", summary: "Discuss doors, visitor access and permissions with a trusted partner." },
      { id: "fiber-splicing", label: "Optical fiber splicing", summary: "Discuss joining or repairing fiber links with a trusted partner." },
      { id: "otdr-testing", label: "OTDR testing", summary: "Discuss fiber link testing, fault investigation and reporting with a trusted partner." },
    ],
  },
] as const;

export function RecentServiceOptions({ exclude }: { exclude?: string }) {
  return recentServiceGroups.map(({ title, options }) => (
    <optgroup key={title} label={title}>
      {options.filter(({ label }) => label !== exclude).map(({ id, label }) => (
        <option key={id} value={label}>{label}</option>
      ))}
    </optgroup>
  ));
}

export function recentServiceContactHref(id: string, source: string) {
  const service = recentServiceGroups.flatMap(({ options }) => [...options]).find((option) => option.id === id);
  return `/contact?${new URLSearchParams({ from: source, ...(service ? { need: service.label } : {}) })}`;
}
