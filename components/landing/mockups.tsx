import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ArrowDownLeft, ArrowUpRight, ShieldCheck } from "lucide-react";

function StatPill({
  label,
  value,
  tone,
  className,
}: {
  label: string;
  value: string;
  tone: "teal" | "purple";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/80 backdrop-blur-md",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="text-white/60">{label}</span>
        <span
          className={cn(
            "font-semibold",
            tone === "teal" ? "text-[color:var(--teal)]" : "text-[color:var(--purple)]",
          )}
        >
          {value}
        </span>
      </div>
    </div>
  );
}

export function HeroMock() {
  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      {/* glow background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-10 rounded-[48px] bg-[radial-gradient(circle_at_20%_15%,rgba(46,242,208,0.26),transparent_55%),radial-gradient(circle_at_80%_10%,rgba(138,92,255,0.22),transparent_55%),radial-gradient(circle_at_50%_80%,rgba(46,242,208,0.14),transparent_60%)] blur-2xl"
      />

      {/* abstract globe mesh */}
      <div
        aria-hidden="true"
        className="absolute right-6 top-0 h-48 w-48 rounded-full border border-white/12 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.10),transparent_55%),conic-gradient(from_120deg,rgba(46,242,208,0.16),rgba(138,92,255,0.14),rgba(255,255,255,0.06),rgba(46,242,208,0.14))] shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_30px_120px_rgba(46,242,208,0.10)]"
      >
        <div className="absolute inset-0 rounded-full bg-[repeating-linear-gradient(0deg,transparent,transparent_9px,rgba(255,255,255,0.06)_10px),repeating-linear-gradient(90deg,transparent,transparent_9px,rgba(255,255,255,0.05)_10px)] opacity-60 mix-blend-screen" />
      </div>

      {/* phone */}
      <div className="relative z-10 mx-auto mt-10 w-[320px] sm:w-[360px]">
        <div className="relative rounded-[42px] border border-white/14 bg-white/5 p-3 shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_30px_120px_rgba(0,0,0,0.65)] backdrop-blur-xl">
          <div className="absolute left-1/2 top-3 h-6 w-28 -translate-x-1/2 rounded-full bg-black/55 ring-1 ring-white/10" />
          <div className="rounded-[34px] border border-white/10 bg-[radial-gradient(circle_at_20%_10%,rgba(46,242,208,0.14),transparent_45%),radial-gradient(circle_at_85%_0%,rgba(138,92,255,0.18),transparent_50%),linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-5">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-xs font-medium text-white/55">Total balance</p>
                <p className="text-2xl font-semibold tracking-tight text-white">
                  $12,480<span className="text-white/60">.24</span>
                </p>
              </div>
              <Badge variant="teal" className="rounded-full">
                Live
              </Badge>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <Card className="rounded-2xl bg-white/5 p-3">
                <div className="flex items-center gap-2 text-xs text-white/70">
                  <ArrowUpRight className="h-4 w-4 text-[color:var(--teal)]" />
                  Incoming
                </div>
                <div className="mt-2 text-sm font-semibold text-white">$2,140.00</div>
              </Card>
              <Card className="rounded-2xl bg-white/5 p-3">
                <div className="flex items-center gap-2 text-xs text-white/70">
                  <ArrowDownLeft className="h-4 w-4 text-[color:var(--purple)]" />
                  Outgoing
                </div>
                <div className="mt-2 text-sm font-semibold text-white">$980.32</div>
              </Card>
            </div>

            <div className="mt-5 rounded-2xl border border-white/10 bg-black/25 p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-white/60">Recent</p>
                <p className="text-xs text-white/45">instant</p>
              </div>
              <div className="mt-3 space-y-3">
                {[
                  { name: "Mesh Hosting", amount: "-$42.00", tone: "purple" as const },
                  { name: "Orbit Studio", amount: "+$320.00", tone: "teal" as const },
                  { name: "Local Transit", amount: "-$8.20", tone: "purple" as const },
                ].map((t) => (
                  <div key={t.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "h-2.5 w-2.5 rounded-full",
                          t.tone === "teal"
                            ? "bg-[color:var(--teal)] shadow-[0_0_18px_rgba(46,242,208,0.35)]"
                            : "bg-[color:var(--purple)] shadow-[0_0_18px_rgba(138,92,255,0.35)]",
                        )}
                      />
                      <span className="text-sm text-white/85">{t.name}</span>
                    </div>
                    <span
                      className={cn(
                        "text-sm font-semibold",
                        t.tone === "teal"
                          ? "text-[color:color-mix(in_oklab,var(--teal)_75%,white_25%)]"
                          : "text-white/70",
                      )}
                    >
                      {t.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* floating pills */}
        <StatPill
          label="Settlement"
          value="~2.1s"
          tone="teal"
          className="absolute -left-6 top-16 hidden animate-float sm:block"
        />
        <StatPill
          label="FX preview"
          value="On"
          tone="purple"
          className="absolute -right-6 top-28 hidden animate-float sm:block [animation-delay:1.4s]"
        />

        {/* floating security chip */}
        <div className="absolute -bottom-8 left-4 hidden sm:block">
          <div className="rounded-2xl border border-white/12 bg-white/6 px-4 py-3 backdrop-blur-md shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_28px_90px_rgba(138,92,255,0.12)]">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-[color:color-mix(in_oklab,var(--teal)_10%,transparent)] ring-1 ring-white/12">
                <ShieldCheck className="h-5 w-5 text-[color:var(--teal)]" />
              </span>
              <div>
                <p className="text-xs font-semibold text-white">Card controls</p>
                <p className="text-xs text-white/60">Rules apply instantly</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

