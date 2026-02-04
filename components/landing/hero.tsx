import Link from "next/link";

import { HERO_BULLETS } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/landing/container";
import { HeroMock } from "@/components/landing/mockups";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden"
    >
      <div aria-hidden="true" className="absolute inset-0 bg-mesh-glow" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(1200px_600px_at_50%_0%,rgba(0,0,0,0.0),rgba(0,0,0,0.85))]"
      />

      <Container className="relative grid gap-12 pb-16 pt-14 md:grid-cols-2 md:items-center md:gap-10 md:pb-24 md:pt-20">
        <div className="animate-fade-up">
          <Badge variant="purple" className="rounded-full">
            Premium stablecoin banking — reimagined
          </Badge>

          <h1
            id="hero-title"
            className="mt-6 text-balance text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl md:text-6xl"
          >
            <span className="block uppercase tracking-[0.14em] text-white/70 text-sm sm:text-base">
              Banking without borders
            </span>
            <span className="mt-3 block leading-[1.02]">
              Operate globally.
              <span className="text-white/70"> Settle instantly.</span>
              <span className="block">
                Keep <span className="text-[color:var(--teal)]">full control</span>.
              </span>
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-white/70 sm:text-lg">
            VoltPay is a modern account built for the way money moves now: stable
            assets, instant settlement, and card-grade usability—wrapped in a
            security posture you can actually audit.
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {HERO_BULLETS.slice(0, 4).map((b, idx) => (
              <li
                key={b.title}
                className="group rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition-colors hover:bg-white/7"
                style={{ animationDelay: `${90 + idx * 70}ms` }}
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-black/30">
                    <b.icon className="h-4 w-4 text-[color:var(--teal)] group-hover:drop-shadow-[0_0_14px_rgba(46,242,208,0.35)]" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">{b.title}</p>
                    <p className="mt-1 text-sm text-white/65">{b.text}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button size="lg" asChild>
              <Link href="#final-cta">Get the app</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="#cards" aria-label="Explore VoltPay cards section">
                Explore cards
              </Link>
            </Button>
            <Link
              href="#pricing"
              className="text-sm font-semibold text-white/70 underline-offset-4 hover:text-white hover:underline sm:ml-1"
            >
              See pricing
            </Link>
          </div>

          <p className="mt-6 text-xs text-white/50">
            No real card networks or brands shown. Mockups are HTML/CSS.
          </p>
        </div>

        <div className="relative md:justify-self-end">
          <HeroMock />
        </div>
      </Container>
    </section>
  );
}

