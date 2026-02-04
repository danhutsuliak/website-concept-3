import { Check, Minus } from "lucide-react";

import { COMPARE_ROWS, PLANS } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Container } from "@/components/landing/container";
import { cn } from "@/lib/utils";

function Cell({ value }: { value: string | boolean }) {
  if (typeof value === "boolean") {
    return value ? (
      <span className="inline-flex items-center justify-center">
        <Check className="h-4 w-4 text-[color:var(--teal)]" aria-hidden="true" />
        <span className="sr-only">Included</span>
      </span>
    ) : (
      <span className="inline-flex items-center justify-center">
        <Minus className="h-4 w-4 text-white/35" aria-hidden="true" />
        <span className="sr-only">Not included</span>
      </span>
    );
  }
  return <span className="text-sm text-white/75">{value}</span>;
}

function PlanCard({ planKey }: { planKey: (typeof PLANS)[number]["key"] }) {
  const plan = PLANS.find((p) => p.key === planKey)!;
  const badgeVariant: "default" | "teal" | "purple" =
    plan.accent === "teal" ? "teal" : plan.accent === "purple" ? "purple" : "default";

  return (
    <Card className="relative overflow-hidden rounded-3xl bg-white/5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          background:
            plan.accent === "teal"
              ? "radial-gradient(650px 260px at 20% 0%, rgba(46,242,208,0.16), transparent 60%)"
              : plan.accent === "purple"
                ? "radial-gradient(650px 260px at 20% 0%, rgba(138,92,255,0.16), transparent 60%)"
                : "radial-gradient(650px 260px at 20% 0%, rgba(255,255,255,0.10), transparent 60%)",
        }}
      />
      <CardHeader className="relative">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Badge variant={badgeVariant}>{plan.name}</Badge>
            <CardTitle className="mt-4 text-white">
              {plan.price}{" "}
              {plan.price === "$0" ? (
                <span className="text-sm font-medium text-white/55">forever</span>
              ) : null}
            </CardTitle>
            <p className="mt-2 text-sm text-white/70">{plan.tagline}</p>
          </div>
          <Button size="sm" variant={plan.accent === "neutral" ? "secondary" : "default"}>
            {plan.cta}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="relative">
        <Separator className="mb-5 bg-white/10" />
        <ul className="space-y-2 text-sm text-white/75">
          {plan.perks.map((p) => (
            <li key={p} className="flex items-start gap-2">
              <Check className="mt-0.5 h-4 w-4 text-[color:var(--teal)]" aria-hidden="true" />
              {p}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

export function CompareCards() {
  return (
    <section id="pricing" aria-labelledby="compare-title" className="py-16 sm:py-20">
      <Container>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-white/60">
              Compare cards
            </p>
            <h2
              id="compare-title"
              className="mt-3 text-balance text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl"
            >
              Pick the control level your workflow needs.
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-white/65">
            Start free, upgrade when you need tighter policies, faster settlement,
            or team-grade operations.
          </p>
        </div>

        {/* Mobile: accordion */}
        <div className="mt-10 lg:hidden">
          <Accordion type="single" collapsible className="space-y-3">
            {PLANS.map((p) => (
              <AccordionItem key={p.key} value={p.key}>
                <AccordionTrigger>
                  <span className="flex w-full items-center justify-between gap-3">
                    <span className="flex items-center gap-3">
                      <Badge
                        variant={
                          p.accent === "teal"
                            ? "teal"
                            : p.accent === "purple"
                              ? "purple"
                              : "default"
                        }
                      >
                        {p.name}
                      </Badge>
                      <span className="text-sm text-white/70">{p.price}</span>
                    </span>
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-4">
                    <p className="text-sm text-white/70">{p.tagline}</p>
                    <ul className="space-y-2 text-sm text-white/75">
                      {p.perks.map((perk) => (
                        <li key={perk} className="flex items-start gap-2">
                          <Check
                            className="mt-0.5 h-4 w-4 text-[color:var(--teal)]"
                            aria-hidden="true"
                          />
                          {perk}
                        </li>
                      ))}
                    </ul>
                    <Button className="w-full" variant={p.accent === "neutral" ? "secondary" : "default"}>
                      Get card
                    </Button>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Desktop: comparison table + plan cards */}
        <div className="mt-10 hidden lg:block">
          <div className="grid gap-6 lg:grid-cols-3">
            <PlanCard planKey="standard" />
            <PlanCard planKey="premium" />
            <PlanCard planKey="luxe" />
          </div>

          <div className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm">
            <div className="grid grid-cols-[1.2fr_repeat(3,0.9fr)] gap-px bg-white/10">
              <div className="bg-black/40 p-4 text-sm font-semibold text-white/80">
                Feature
              </div>
              {PLANS.map((p) => (
                <div
                  key={p.key}
                  className={cn(
                    "bg-black/40 p-4 text-sm font-semibold text-white",
                    p.accent === "teal" && "text-[color:var(--teal)]",
                    p.accent === "purple" && "text-[color:var(--purple)]",
                  )}
                >
                  {p.name}
                </div>
              ))}

              {COMPARE_ROWS.map((r) => (
                <div key={r.label} className="contents">
                  <div className="bg-black/25 p-4 text-sm text-white/75">
                    {r.label}
                  </div>
                  <div className="bg-black/25 p-4 text-center">
                    <Cell value={r.standard} />
                  </div>
                  <div className="bg-black/25 p-4 text-center">
                    <Cell value={r.premium} />
                  </div>
                  <div className="bg-black/25 p-4 text-center">
                    <Cell value={r.luxe} />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col items-stretch gap-3 border-t border-white/10 bg-black/20 p-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-white/60">
                Want a custom rollout for a team? Luxe includes policy controls and 24/7 channel support.
              </p>
              <div className="flex items-center gap-3">
                <Button variant="secondary">Talk to sales</Button>
                <Button>Get card</Button>
              </div>
            </div>
          </div>
        </div>

        {/* Optional: tabs for quick scan (all sizes) */}
        <div className="mt-12">
          <Tabs defaultValue="premium">
            <TabsList aria-label="Card tiers">
              <TabsTrigger value="standard">Standard</TabsTrigger>
              <TabsTrigger value="premium">Premium</TabsTrigger>
              <TabsTrigger value="luxe">Luxe</TabsTrigger>
            </TabsList>
            <TabsContent value="standard">
              <div className="grid gap-6 lg:grid-cols-2">
                <PlanCard planKey="standard" />
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-white/70">
                  <p className="text-base font-semibold text-white">
                    A clean start for everyday spend.
                  </p>
                  <p className="mt-2 leading-relaxed">
                    Use VoltPay as your daily driver: card controls, instant receipts, and transparent FX preview.
                  </p>
                  <Separator className="my-5 bg-white/10" />
                  <p className="text-xs text-white/50">
                    Pricing and perks are illustrative for this concept landing page.
                  </p>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="premium">
              <div className="grid gap-6 lg:grid-cols-2">
                <PlanCard planKey="premium" />
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-white/70">
                  <p className="text-base font-semibold text-white">
                    The best balance for power users.
                  </p>
                  <p className="mt-2 leading-relaxed">
                    Faster settlement, advanced rules, and operational exports—ideal for contractors and small teams.
                  </p>
                  <Separator className="my-5 bg-white/10" />
                  <p className="text-xs text-white/50">
                    No real card networks are referenced or implied.
                  </p>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="luxe">
              <div className="grid gap-6 lg:grid-cols-2">
                <PlanCard planKey="luxe" />
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-white/70">
                  <p className="text-base font-semibold text-white">
                    Money as infrastructure.
                  </p>
                  <p className="mt-2 leading-relaxed">
                    Policy-driven controls, stronger posture, and support for global operations teams.
                  </p>
                  <Separator className="my-5 bg-white/10" />
                  <p className="text-xs text-white/50">
                    Built with minimal dependencies: Radix UI + shadcn patterns.
                  </p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </Container>
    </section>
  );
}

