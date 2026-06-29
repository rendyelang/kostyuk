import type { ReactNode } from "react";
import { cn } from "../ui/utils";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  strong?: boolean;
}

export function GlassCard({ children, className, hover, strong }: GlassCardProps) {
  return (
    <div
      className={cn(
        strong ? "glass-strong" : "glass",
        "rounded-3xl",
        hover && "glass-hover",
        className,
      )}
    >
      {children}
    </div>
  );
}
