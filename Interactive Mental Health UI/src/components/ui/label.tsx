import * as React from "react";

import { cn } from "./utils";

export function Label({
  className,
  ...props
}: React.ComponentProps<"label">) {
  return (
    <label
      className={cn(
        "px-3 py-1.5 text-sm font-semibold text-[var(--color-ink)]",
        className,
      )}
      {...props}
    />
  );
}
