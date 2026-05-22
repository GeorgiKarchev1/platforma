import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium border",
  {
    variants: {
      variant: {
        default:
          "bg-surface text-muted-foreground border-border",
        accent:
          "bg-accent/15 text-accent border-accent/30",
        success:
          "bg-success/10 text-success border-success/30",
        warning:
          "bg-warning/10 text-warning border-warning/30",
        outline:
          "bg-transparent text-foreground border-border-bright",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, className }))} {...props} />;
}

export { badgeVariants };
