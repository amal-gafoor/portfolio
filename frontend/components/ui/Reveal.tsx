import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Fade-up entrance done in plain CSS (see .reveal in globals.css), so the content
 * is visible even before, or without, JavaScript loading.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <div className={cn("reveal", className)} style={delay ? { animationDelay: `${delay}s` } : undefined}>
      {children}
    </div>
  );
}
