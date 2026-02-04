import { FEATURES } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/landing/container";
import { cn } from "@/lib/utils";

function MiniVisual({ type }: { type: "spend" | "send" | "grow" }) {
  if (type === "spend") {
    return (
      <div
        aria-hidden="true"
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_20%_10%,rgba(46,242,208,0.18),transparent_55%),radial-gradient(circle_at_80%_0%,rgba(138,92,255,0.14),transparent_55%),linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-5"
      >
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-white/60">Daily limit</p>
            <p className="text-2xl font-semibold text-white">$1,250</p>
          </div>
          <Badge variant="teal">Smart rules</Badge>
        </div>
        <div className="mt-6 space-y-3">
          {["Groceries", "Subscriptions", "Travel"].map((x) => (
            <div key={x} className="flex items-center justify-between">
              <span className="text-sm text-white/80">{x}</span>
              <span className="text-sm font-semibold text-white/70">Allowed</span>
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[color:var(--teal)] opacity-10 blur-2xl" />
      </div>
    );
  }

  if (type === "send") {
    return (
      <div
        aria-hidden="true"
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_25%_20%,rgba(138,92,255,0.18),transparent_55%),radial-gradient(circle_at_85%_15%,rgba(46,242,208,0.14),transparent_55%),linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-5"
      >
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-white">Payment link</p>
          <span className="rounded-full border border-white/10 bg-black/35 px-3 py-1 text-xs text-white/70">
            voltpay.app/pay/…
          </span>
        </div>
        <div className="mt-5 grid gap-2">
          {[
            { name: "Orbit Studio", status: "Paid", tone: "teal" as const },
            { name: "Mira Kwon", status: "Pending", tone: "purple" as const },
            { name: "Jonas Berg", status: "Paid", tone: "teal" as const },
          ].map((p) => (
            <div
              key={p.name}
              className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
            >
              <span className="text-sm text-white/85">{p.name}</span>
              <span
                className={cn(
                  "text-xs font-semibold",
                  p.tone === "teal"
                    ? "text-[color:var(--teal)]"
                    : "text-[color:var(--purple)]",
                )}
              >
                {p.status}
              </span>
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute -left-12 -bottom-12 h-40 w-40 rounded-full bg-[color:var(--purple)] opacity-10 blur-2xl" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_20%_0%,rgba(46,242,208,0.16),transparent_55%),radial-gradient(circle_at_80%_10%,rgba(138,92,255,0.18),transparent_60%),linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-5"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold text-white/60">Yield tier</p>
          <p className="mt-1 text-xl font-semibold text-white">
            <span className="text-[color:var(--teal)]">4.2%</span>{" "}
            <span className="text-white/60">APR</span>
          </p>
        </div>
        <Badge variant="purple">Guardrails</Badge>
      </div>
      <div className="mt-6 grid grid-cols-6 items-end gap-2">
        {[18, 28, 24, 40, 36, 48].map((h, i) => (
          <div
            key={i}
            className="rounded-full bg-white/10"
            style={{
              height: `${h}px`,
              background:
                i > 3
                  ? "color-mix(in oklab, var(--teal) 35%, transparent)"
                  : "rgba(255,255,255,0.10)",
            }}
          />
        ))}
      </div>
      <p className="mt-3 text-xs text-white/55">Exit anytime. Transparent exposure.</p>
      <div className="pointer-events-none absolute -right-12 -bottom-12 h-40 w-40 rounded-full bg-[color:var(--teal)] opacity-10 blur-2xl" />
    </div>
  );
}

export function Features() {
  return (
    <section id="about" aria-labelledby="features-title" className="py-16 sm:py-20">
      <Container>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-white/60">
              Bank-like benefits, re-engineered
            </p>
            <h2
              id="features-title"
              className="mt-3 text-balance text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl"
            >
              Everything you expect from a bank—built with modern rails.
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-white/65">
            VoltPay keeps the familiar parts (cards, controls, statements) while
            upgrading the core: faster settlement, clearer fees, and automation
            where it matters.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <Card
              key={f.key}
              className="group relative overflow-hidden rounded-3xl bg-white/5 transition-transform duration-200 hover:-translate-y-1"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                style={{
                  background:
                    f.key === "spend"
                      ? "radial-gradient(600px 220px at 20% 0%, rgba(46,242,208,0.18), transparent 60%)"
                      : f.key === "send"
                        ? "radial-gradient(600px 220px at 20% 0%, rgba(138,92,255,0.18), transparent 60%)"
                        : "radial-gradient(600px 220px at 20% 0%, rgba(46,242,208,0.14), transparent 60%), radial-gradient(600px 220px at 80% 0%, rgba(138,92,255,0.14), transparent 60%)",
                }}
              />
              <CardHeader className="relative">
                <div className="flex items-center justify-between">
                  <Badge variant={f.key === "send" ? "purple" : "teal"}>
                    {f.eyebrow}
                  </Badge>
                  <span className="grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-black/25">
                    <f.icon className="h-5 w-5 text-white/85" />
                  </span>
                </div>
                <CardTitle className="mt-4 text-xl text-white">{f.title}</CardTitle>
              </CardHeader>
              <CardContent className="relative">
                <p className="text-sm leading-relaxed text-white/70">
                  {f.description}
                </p>
                <ul className="mt-5 space-y-2 text-sm text-white/70">
                  {f.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-white/40"
                      />
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <MiniVisual type={f.key} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

