import { TESTIMONIALS } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/landing/container";
import { cn } from "@/lib/utils";

function initials(name: string) {
  const parts = name.trim().split(/\s+/).slice(0, 2);
  return parts.map((p) => p[0]?.toUpperCase()).join("");
}

export function Testimonials() {
  return (
    <section aria-labelledby="testimonials-title" className="py-16 sm:py-20">
      <Container>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-white/60">
              Testimonials
            </p>
            <h2
              id="testimonials-title"
              className="mt-3 text-balance text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl"
            >
              Built for operators who care about speed and control.
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-white/65">
            Fictional posts inspired by real pain points: settlement delays,
            opaque fees, and brittle controls.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t, idx) => (
            <Card
              key={t.handle}
              className={cn(
                "group relative overflow-hidden rounded-3xl bg-white/5 transition-transform duration-200 hover:-translate-y-1",
              )}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                style={{
                  background:
                    idx % 3 === 0
                      ? "radial-gradient(500px 220px at 20% 0%, rgba(46,242,208,0.16), transparent 60%)"
                      : idx % 3 === 1
                        ? "radial-gradient(500px 220px at 20% 0%, rgba(138,92,255,0.16), transparent 60%)"
                        : "radial-gradient(500px 220px at 20% 0%, rgba(255,255,255,0.10), transparent 60%)",
                }}
              />
              <CardContent className="relative p-6">
                <div className="flex items-center gap-3">
                  <div
                    aria-hidden="true"
                    className={cn(
                      "grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/6 text-sm font-semibold text-white",
                    )}
                    style={{
                      background:
                        idx % 2 === 0
                          ? "radial-gradient(circle at 30% 30%, rgba(46,242,208,0.22), rgba(255,255,255,0.06))"
                          : "radial-gradient(circle at 30% 30%, rgba(138,92,255,0.22), rgba(255,255,255,0.06))",
                    }}
                  >
                    {initials(t.name)}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white">
                      {t.name}{" "}
                      <span className="font-medium text-white/55">
                        • {t.role}
                      </span>
                    </p>
                    <p className="text-xs text-white/55">{t.handle}</p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-white/75">
                  {t.content}
                </p>

                <div className="mt-5 flex items-center gap-2 text-xs text-white/45">
                  <span className="h-1 w-1 rounded-full bg-white/25" />
                  VoltPay Community
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

