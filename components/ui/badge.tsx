import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border border-white/12 bg-white/6 px-2.5 py-1 text-xs font-semibold text-white/85 backdrop-blur-sm",
  {
    variants: {
      variant: {
        default: "",
        teal:
          "border-[color:color-mix(in_oklab,var(--teal)_35%,white_0%)] bg-[color:color-mix(in_oklab,var(--teal)_12%,transparent_88%)] text-[color:color-mix(in_oklab,var(--teal)_80%,white_20%)]",
        purple:
          "border-[color:color-mix(in_oklab,var(--purple)_35%,white_0%)] bg-[color:color-mix(in_oklab,var(--purple)_12%,transparent_88%)] text-[color:color-mix(in_oklab,var(--purple)_82%,white_18%)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };

