import * as React from "react";

import { cn } from "./utils";

export function Separator({
  className,
  ...props
}: React.ComponentProps<"hr">) {
  return (
    <hr
      className={cn(
        "border-t border-[var(--color-border)] my-4",
        className,
      )}
      {...props}
    />
  );
}
