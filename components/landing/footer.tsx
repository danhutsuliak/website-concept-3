import Link from "next/link";
import { Download, ExternalLink } from "lucide-react";

import { Container } from "@/components/landing/container";
import { Separator } from "@/components/ui/separator";
import { VoltPayLogo } from "@/components/landing/logo";
import { Button } from "@/components/ui/button";

const FOOTER_LINKS: Array<{
  title: string;
  links: Array<{ label: string; href: string }>;
}> = [
  {
    title: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "Blog", href: "#blog" },
      { label: "Careers", href: "#" },
      { label: "Press", href: "#" },
    ],
  },
  {
    title: "Product",
    links: [
      { label: "Cards", href: "#cards" },
      { label: "Pricing", href: "#pricing" },
      { label: "Security", href: "#cards" },
      { label: "Status", href: "#" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help center", href: "#" },
      { label: "Contact", href: "#" },
      { label: "Terms", href: "#" },
      { label: "Privacy", href: "#" },
    ],
  },
];

function StoreButton({ label }: { label: string }) {
  return (
    <Button
      variant="secondary"
      className="h-12 justify-between rounded-2xl px-4 text-left"
    >
      <span className="flex items-center gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-black/30">
          <Download className="h-4 w-4 text-white/80" />
        </span>
        <span className="leading-tight">
          <span className="block text-[11px] font-medium text-white/55">
            Download on
          </span>
          <span className="block text-sm font-semibold text-white">{label}</span>
        </span>
      </span>
      <ExternalLink className="h-4 w-4 text-white/50" aria-hidden="true" />
    </Button>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/20">
      <Container className="py-12">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <VoltPayLogo />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/65">
              VoltPay is a concept brand and UI exploration. Built for a premium,
              technical audience who wants global payments to feel as predictable as software.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 sm:max-w-md">
              <StoreButton label="App Gallery" />
              <StoreButton label="Play Store" />
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {FOOTER_LINKS.map((col) => (
              <div key={col.title}>
                <p className="text-sm font-semibold text-white/80">{col.title}</p>
                <ul className="mt-4 space-y-3 text-sm">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="text-white/60 transition-colors hover:text-white"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <Separator className="my-10 bg-white/10" />

        <div className="flex flex-col gap-4 text-xs text-white/45 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} VoltPay. All rights reserved.</p>
          <p className="max-w-3xl leading-relaxed">
            Disclaimer: VoltPay is a fictional product concept. No real financial
            services are offered, and any pricing, features, or coverage shown are
            illustrative only. Do not interpret this page as financial advice.
          </p>
        </div>
      </Container>
    </footer>
  );
}

