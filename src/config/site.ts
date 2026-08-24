import {
  ShieldCheck,
  Shirt,
  LayoutGrid,
  Sparkles,
  Box,
  Plane,
  SquareStack,
  Brush,
  type LucideIcon,
} from "lucide-react";

export const siteConfig = {
  name: "BarberVault",
  url: "https://barbervault.com",
  tagline: "Professional-Grade Barber & Salon Tools",
  description:
    "Premium barber and salon tools, organizers, and accessories built for professionals and home users alike.",
  email: "support@barbervault.com",
  phone: "+1 (800) 555-0142",
  address: {
    line1: "1207 Orange Street",
    city: "Wilmington",
    state: "DE",
    zip: "19801",
    country: "United States",
  },
  freeShippingThreshold: 50,
  currency: "USD",
  currencySymbol: "$",
};

export interface CategoryConfig {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  icon: LucideIcon;
}

export const productCategories: CategoryConfig[] = [
  {
    slug: "clipper-guards",
    name: "Clipper Guards & Cases",
    shortName: "Clipper Guards",
    description:
      "Durable clipper guards, blade covers, and protective cases to keep your tools sharp and safe.",
    icon: ShieldCheck,
  },
  {
    slug: "capes-aprons",
    name: "Capes & Aprons",
    shortName: "Capes & Aprons",
    description:
      "Waterproof, stain-resistant barber capes and aprons designed for comfort and durability.",
    icon: Shirt,
  },
  {
    slug: "tool-organizers",
    name: "Tool Organizers",
    shortName: "Organizers",
    description:
      "Keep your workstation tidy with professional-grade tool organizers and storage solutions.",
    icon: LayoutGrid,
  },
  {
    slug: "disinfection-trays",
    name: "Disinfection Trays",
    shortName: "Disinfection",
    description:
      "UV and chemical disinfection trays to meet salon sanitation standards and keep tools clean.",
    icon: Sparkles,
  },
  {
    slug: "clip-boxes",
    name: "Clip & Pin Boxes",
    shortName: "Clip Boxes",
    description:
      "Secure storage boxes for clips, pins, and small accessories. Stay organized on the go.",
    icon: Box,
  },
  {
    slug: "travel-cases",
    name: "Travel Cases",
    shortName: "Travel Cases",
    description:
      "Hard-shell and padded travel cases for barbers on the move. Protect your gear anywhere.",
    icon: Plane,
  },
  {
    slug: "workstation-mats",
    name: "Workstation Mats",
    shortName: "Mats",
    description:
      "Anti-slip, easy-clean workstation mats that provide a professional surface for every cut.",
    icon: SquareStack,
  },
  {
    slug: "tool-holders",
    name: "Tool Holders & Stands",
    shortName: "Tool Holders",
    description:
      "Sturdy holders and stands for clippers, trimmers, and shears. Keep tools within reach.",
    icon: Brush,
  },
];

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  ...productCategories.map((c) => ({
    label: c.shortName,
    href: `/shop/${c.slug}`,
  })),
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function getCategoryBySlug(slug: string) {
  return productCategories.find((c) => c.slug === slug);
}
