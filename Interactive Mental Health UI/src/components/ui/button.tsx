import * as React from "react";

import { cn } from "./utils";

export function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & {
  variant?: "default" | "secondary" | "outline" | "ghost" | "destructive";
  size?: "default" | "sm" | "lg" | "icon";
  asChild?: boolean;
}) {
  const Comp = asChild ? "button" : "button";

  const base =
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)] disabled:text-[var(--color-text-soft)]";

  const variants = {
    default:
      "bg-[var(--color-ink)] text-[var(--color-paper)] hover:bg-[var(--color-ink-soft)] active:scale-95",
    secondary:
      "bg-[var(--color-clay-soft)] text-[var(--color-ink)] hover:bg-[var(--color-clay)] active:scale-95",
    outline:
      "border border-[var(--color-border)] bg-transparent text-[var(--color-ink)] hover:bg-[var(--color-clay-soft)] active:scale-95",
    ghost:
      "bg-transparent text-[var(--color-ink)] hover:bg-[var(--color-clay-soft)] active:scale-95",
    destructive:
      "bg-[var(--color-destructive)] text-[var(--color-paper)] hover:bg-[var(--color-destructive)] active:scale-95",
  };

  const sizes = {
    default: "h-10 px-4 py-2",
    sm: "h-8 rounded-md px-3",
    lg: "h-11 rounded-md px-6",
    icon: "h-10 w-10 rounded-md",
  };

  return (
    <Comp
      data-slot="button"
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}
