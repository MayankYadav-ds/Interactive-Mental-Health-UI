import * as React from "react";

import { cn } from "./utils";

export function Badge({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"span"> & {
  variant?: "default" | "secondary" | "outline" | "destructive";
}) {
  const variants = {
    default: "bg-[var(--color-ink)] text-[var(--color-paper)]",
    secondary: "bg-[var(--color-sage-soft)] text-[var(--color-ink-soft)]",
    outline:
      "border border-[var(--color-border)] bg-transparent text-[var(--color-ink-soft)]",
    destructive:
      "bg-[var(--color-destructive-soft)] text-[var(--color-destructive)]",
  };

  return (
    <span
      data-slot="badge"
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
