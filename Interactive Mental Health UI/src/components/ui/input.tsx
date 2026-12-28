import * as React from "react";

import { cn } from "./utils";

export function Input({
  className,
  type,
  ...props
}: React.ComponentProps<"input"> & { type?: string }) {
  return (
    <input
      type={type}
      className={cn(
        "flex h-10 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-paper)] px-3 py-2 text-sm placeholder:text-[var(--color-text-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ring)] disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}
