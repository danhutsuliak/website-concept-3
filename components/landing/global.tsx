import { COUNTRIES, SECURITY } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/landing/container";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export function GlobalSection() {
  return (
    <section
      id="cards"
      aria-labelledby="global-title"
      className="py-16 sm:py-20"
    >
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold tracking-wide text-white/60">
              Works everywhere
            </p>
            <h2
              id="global-title"
              className="mt-3 text-balance text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl"
            >
              Your account follows you—without the friction.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/65">
              Spend locally, settle globally. VoltPay is designed to feel native
              no matter where you are, with clear FX previews and predictable
              routing.
            </p>

            <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-white">Coverage</p>
                <Badge variant="teal">Growing weekly</Badge>
              </div>
              <Separator className="my-5 bg-white/10" />
              <ul className="grid gap-3 sm:grid-cols-2">
                {COUNTRIES.map((c) => (
                  <li key={c.name} className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className={`h-3 w-3 rounded-full shadow-[0_0_18px_rgba(46,242,208,0.10)] ${c.dot}`}
                    />
                    <span className="text-sm text-white/80">{c.name}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs text-white/50">
                Country list is illustrative and not tied to any real provider.
              </p>
            </div>
          </div>

          <Card className="relative overflow-hidden rounded-3xl bg-white/5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-[color:var(--purple)] opacity-15 blur-3xl"
            />
            <CardHeader className="relative">
              <Badge variant="purple" className="w-fit">
                Security
              </Badge>
              <CardTitle className="mt-4 text-white">{SECURITY.title}</CardTitle>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                {SECURITY.description}
              </p>
            </CardHeader>
            <CardContent className="relative">
              <ul className="space-y-3">
                {SECURITY.bullets.map((b) => (
                  <li key={b.text} className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-9 w-9 place-items-center rounded-2xl border border-white/10 bg-black/25">
                      <b.icon className="h-4 w-4 text-[color:var(--teal)]" />
                    </span>
                    <p className="text-sm text-white/75">{b.text}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-6 rounded-2xl border border-white/10 bg-black/25 p-4">
                <p className="text-xs font-semibold text-white/70">Controls</p>
                <p className="mt-1 text-sm text-white/70">
                  Create rules by category, merchant, or amount. Lock instantly
                  if something looks off.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </Container>
    </section>
  );
}

