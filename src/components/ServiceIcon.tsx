import { Calculator, Globe, LayoutDashboard, Megaphone, Palette, ReceiptText, Search, ShoppingBag, Smartphone, Users, Workflow } from "lucide-react";
import type { ServiceIconKey } from "@/data/services";

const icons = {
  dashboard: LayoutDashboard,
  crm: Users,
  mobile: Smartphone,
  automation: Workflow,
  marketing: Megaphone,
  accounting: Calculator,
  tax: ReceiptText,
  website: Globe,
  ecommerce: ShoppingBag,
  seo: Search,
  brand: Palette,
} as const;

export default function ServiceIcon({
  name,
  className = "w-5 h-5",
}: {
  name: ServiceIconKey;
  className?: string;
}) {
  const Icon = icons[name];
  return <Icon className={className} aria-hidden="true" />;
}
