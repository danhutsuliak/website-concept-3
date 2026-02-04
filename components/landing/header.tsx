import Link from "next/link";

import { NAV } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { VoltPayLogo } from "@/components/landing/logo";
import { Container } from "@/components/landing/container";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/30 backdrop-blur-xl">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
      >
        Skip to content
      </a>
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="/" aria-label="VoltPay home" className="shrink-0">
          <VoltPayLogo />
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-medium text-white/70 transition-colors hover:text-white",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" asChild>
            <Link href="#pricing" aria-label="Open pricing section">
              View pricing
            </Link>
          </Button>
          <Button size="sm" asChild>
            <Link href="#final-cta" aria-label="Get the app">
              Get the app
            </Link>
          </Button>
        </div>
      </Container>
    </header>
  );
}

