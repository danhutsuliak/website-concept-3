import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRight,
  BadgeCheck,
  Coins,
  Globe,
  Lock,
  Sparkles,
  TrendingUp,
  Wallet,
  Zap,
} from "lucide-react";

export type NavItem = { label: string; href: string };

export const NAV: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Cards", href: "#cards" },
  { label: "Pricing", href: "#pricing" },
  { label: "Blog", href: "#blog" },
];

export const AS_SEEN_IN: { name: string }[] = [
  { name: "NeonLedger" },
  { name: "Arcadia Wire" },
  { name: "Quanta Daily" },
  { name: "Signal & Co." },
  { name: "Midnight Index" },
  { name: "Prism Review" },
];

export const HERO_BULLETS: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Coins,
    title: "Stablecoin-native",
    text: "Hold, spend, and route value with stable assets—without the old rails.",
  },
  {
    icon: Globe,
    title: "Global access",
    text: "One account. Multiple currencies. Built for remote life and cross-border teams.",
  },
  {
    icon: Zap,
    title: "Instant payments",
    text: "Settle in seconds with transparent fees and real-time confirmations.",
  },
  {
    icon: Lock,
    title: "Security-first",
    text: "Bank-grade controls, device binding, and smart risk checks by default.",
  },
];

export type Feature = {
  key: "spend" | "send" | "grow";
  title: string;
  eyebrow: string;
  description: string;
  icon: LucideIcon;
  highlights: string[];
};

export const FEATURES: Feature[] = [
  {
    key: "spend",
    eyebrow: "Spend",
    title: "Tap-to-pay, online, and everywhere in between",
    description:
      "Use VoltPay like a premium card—without sacrificing control, transparency, or speed.",
    icon: Wallet,
    highlights: ["Dynamic limits", "Smart merchant rules", "Instant receipts"],
  },
  {
    key: "send",
    eyebrow: "Send & Receive",
    title: "Move money like data: fast, programmable, global",
    description:
      "Send payments to people or businesses with a link, handle payouts, and reconcile automatically.",
    icon: ArrowUpRight,
    highlights: ["Payment links", "Batch payouts", "Auto-invoices"],
  },
  {
    key: "grow",
    eyebrow: "Grow",
    title: "Earn on idle balances with guardrails",
    description:
      "Put your float to work in curated strategies with clear risk tiers and instant exit.",
    icon: TrendingUp,
    highlights: ["Tiered yields", "Transparent risk", "One-tap exit"],
  },
];

export type Country = { name: string; dot: string };

export const COUNTRIES: Country[] = [
  { name: "United States", dot: "bg-[color:color-mix(in_oklab,var(--teal)_55%,transparent)]" },
  { name: "Canada", dot: "bg-[color:color-mix(in_oklab,var(--purple)_55%,transparent)]" },
  { name: "United Kingdom", dot: "bg-white/35" },
  { name: "Germany", dot: "bg-emerald-400/35" },
  { name: "Poland", dot: "bg-rose-400/35" },
  { name: "UAE", dot: "bg-amber-300/35" },
  { name: "Singapore", dot: "bg-sky-400/35" },
  { name: "Japan", dot: "bg-fuchsia-400/35" },
  { name: "Australia", dot: "bg-lime-300/35" },
  { name: "Brazil", dot: "bg-green-400/35" },
];

export const SECURITY = {
  title: "Bank-grade security",
  description:
    "Fine-grained permissions, passkeys, device checks, and proactive monitoring—built in, not bolted on.",
  bullets: [
    { icon: BadgeCheck, text: "Passkey-ready sign in + recovery keys" },
    { icon: Lock, text: "Real-time fraud scoring and velocity controls" },
    { icon: Sparkles, text: "Privacy-first analytics and encrypted exports" },
  ],
};

export type Testimonial = {
  name: string;
  role: string;
  handle: string;
  content: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Mira Kwon",
    role: "Design Systems Lead",
    handle: "@mirakwon",
    content:
      "VoltPay feels like a terminal for money—fast feedback, clean controls, and zero ambiguity on fees.",
  },
  {
    name: "Danylo R.",
    role: "Indie Founder",
    handle: "@danylor",
    content:
      "Payment links replaced invoices for most clients. They pay in minutes, I reconcile automatically.",
  },
  {
    name: "Noah Patel",
    role: "Growth Analyst",
    handle: "@noahp",
    content:
      "The card rules are the killer feature. Different limits per category and instant notifications—finally.",
  },
  {
    name: "Elena Voss",
    role: "Security Engineer",
    handle: "@elenav",
    content:
      "Device binding + passkeys made onboarding painless. Love that the defaults are conservative.",
  },
  {
    name: "Sasha Lin",
    role: "Ops Manager",
    handle: "@sashalin",
    content:
      "Batch payouts + exports saved our team hours weekly. It’s the cleanest ledger experience I’ve used.",
  },
  {
    name: "Mateo Silva",
    role: "Remote Contractor",
    handle: "@mateos",
    content:
      "Getting paid globally without the wire-fee headache is the whole point. VoltPay nails it.",
  },
  {
    name: "Priya Nair",
    role: "Finance Lead",
    handle: "@priyanair",
    content:
      "Clear pricing and predictable settlement. The UI is premium and the controls are actually useful.",
  },
  {
    name: "Jonas Berg",
    role: "Product Manager",
    handle: "@jonasberg",
    content:
      "It’s rare to see fintech UI that’s both beautiful and operationally honest. VoltPay is both.",
  },
];

export type Plan = {
  key: "standard" | "premium" | "luxe";
  name: string;
  price: string;
  tagline: string;
  accent: "teal" | "purple" | "neutral";
  cta: string;
  perks: string[];
};

export const PLANS: Plan[] = [
  {
    key: "standard",
    name: "Standard",
    price: "$0",
    tagline: "Clean essentials for everyday spend.",
    accent: "neutral",
    cta: "Get card",
    perks: [
      "Virtual card + basic controls",
      "Payment links",
      "Instant notifications",
      "Transparent FX preview",
    ],
  },
  {
    key: "premium",
    name: "Premium",
    price: "$12/mo",
    tagline: "More limits, more insights, more speed.",
    accent: "teal",
    cta: "Get card",
    perks: [
      "Priority settlement",
      "Advanced card rules",
      "Team payouts (batch)",
      "Monthly encrypted exports",
    ],
  },
  {
    key: "luxe",
    name: "Luxe",
    price: "$29/mo",
    tagline: "For teams that treat money like infrastructure.",
    accent: "purple",
    cta: "Get card",
    perks: [
      "Multi-device security policies",
      "Dedicated risk controls",
      "Custom spend categories",
      "24/7 support channel",
    ],
  },
];

export type CompareRow = {
  label: string;
  standard: string | boolean;
  premium: string | boolean;
  luxe: string | boolean;
};

export const COMPARE_ROWS: CompareRow[] = [
  { label: "Virtual card", standard: true, premium: true, luxe: true },
  { label: "Physical card", standard: "Optional", premium: "Included", luxe: "Included" },
  { label: "Instant settlement", standard: "Standard", premium: "Priority", luxe: "Priority+" },
  { label: "Card rules", standard: "Basic", premium: "Advanced", luxe: "Advanced+" },
  { label: "Batch payouts", standard: false, premium: true, luxe: true },
  { label: "Exports", standard: "CSV", premium: "Encrypted", luxe: "Encrypted + API" },
  { label: "Support", standard: "Email", premium: "Priority email", luxe: "24/7 channel" },
];

export const FAQ: { q: string; a: string }[] = [
  {
    q: "Is VoltPay a bank?",
    a: "No. VoltPay is a payments and card experience layered on top of modern rails, built to be transparent and programmable.",
  },
  {
    q: "What do you mean by “stablecoin-native”?",
    a: "Balances and transfers are optimized for stable assets with predictable value, plus clear conversion when you need local currency.",
  },
  {
    q: "How fast are transfers?",
    a: "Most transfers settle in seconds. If a route needs additional checks, you’ll see the status and ETA upfront.",
  },
  {
    q: "Can I control where the card can be used?",
    a: "Yes. Set category rules, merchant locks, and dynamic limits. Changes apply instantly across devices.",
  },
  {
    q: "Do you support teams?",
    a: "Premium and Luxe include batch payouts and shared controls—great for contractors, ops, and global teams.",
  },
  {
    q: "What happens if I lose my device?",
    a: "You can revoke sessions, rotate keys, and recover securely with passkeys + recovery codes. Luxe adds multi-device policies.",
  },
  {
    q: "Are there hidden fees?",
    a: "No. Fees are shown before you confirm any conversion or transfer. You’ll always see the exact total.",
  },
  {
    q: "Is VoltPay available worldwide?",
    a: "Coverage expands continuously. The “Works everywhere” list shows current supported regions and payment availability.",
  },
];

