import * as React from "preact/compat";

import { cn } from "@/lib/utils";

const variants = {
  default: "badge badge--default",
  secondary: "badge badge--secondary",
  outline: "badge badge--outline",
};

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: keyof typeof variants;
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return <span className={cn(variants[variant], className)} {...props} />;
}

export { Badge };
