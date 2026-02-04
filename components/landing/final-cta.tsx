import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/landing/container";
import { Badge } from "@/components/ui/badge";

export function FinalCta() {
  return (
    <section id="final-cta" aria-labelledby="final-cta-title" className="py-16 sm:py-20">
      <Container>
        <div className="relative overflow-hidden rounded-[44px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-12 bg-[radial-gradient(900px_360px_at_15%_10%,rgba(46,242,208,0.22),transparent_60%),radial-gradient(900px_360px_at_85%_10%,rgba(138,92,255,0.20),transparent_60%)] blur-2xl"
          />
          <div className="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <Badge variant="teal" className="rounded-full">
                Launch-ready experience
              </Badge>
              <h2
                id="final-cta-title"
                className="mt-5 text-balance text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl md:text-5xl"
              >
                Spend stablecoins in the real world
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
                A premium card layer on top of modern settlement. Transparent fees,
                instant receipts, and controls that feel like software—because they are.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button size="lg" asChild>
                  <Link href="#pricing" aria-label="Get VoltPay card">
                    Get the app <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="#about">Explore features</Link>
                </Button>
              </div>

              <p className="mt-5 text-xs text-white/50">
                Concept landing page. No real financial product is being offered.
              </p>
            </div>

            <Card className="relative overflow-hidden rounded-3xl bg-black/30 p-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[color:var(--teal)] opacity-10 blur-3xl"
              />
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-white/5">
                  <Sparkles className="h-5 w-5 text-[color:var(--teal)]" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">VoltPay Card</p>
                  <p className="text-xs text-white/60">
                    Control-first, premium by default
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs font-semibold text-white/70">What you get</p>
                <ul className="mt-3 space-y-2 text-sm text-white/75">
                  {[
                    "Instant receipts & merchant data",
                    "Dynamic rules and spend limits",
                    "Global settlement with clear FX preview",
                    "Security posture you can audit",
                  ].map((x) => (
                    <li key={x} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-white/35"
                      />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex items-center justify-between rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-xs text-white/60">
                <span>Setup time</span>
                <span className="font-semibold text-white/80">~2 minutes</span>
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
}

