import * as React from "react";

import { cn } from "@/lib/utils";

export function VoltPayLogo({
  className,
  withWordmark = true,
}: {
  className?: string;
  withWordmark?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span
        aria-hidden="true"
        className="relative grid h-8 w-8 place-items-center rounded-xl border border-white/12 bg-white/6 shadow-[0_0_0_1px_rgba(46,242,208,0.18),0_18px_60px_rgba(46,242,208,0.10)]"
      >
        <span className="absolute inset-0 rounded-xl bg-[radial-gradient(circle_at_30%_30%,rgba(46,242,208,0.35),transparent_55%),radial-gradient(circle_at_70%_70%,rgba(138,92,255,0.25),transparent_60%)]" />
        <span className="relative h-3.5 w-3.5 rotate-45 rounded-sm bg-[color:var(--teal)] shadow-[0_0_24px_rgba(46,242,208,0.35)]" />
      </span>
      {withWordmark ? (
        <span className="text-sm font-semibold tracking-wide text-white">
          Volt<span className="text-white/70">Pay</span>
        </span>
      ) : null}
    </span>
  );
}

