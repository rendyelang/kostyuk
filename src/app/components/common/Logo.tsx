import { Building2 } from "lucide-react";
import { cn } from "../ui/utils";

export function Logo({
  className,
  showText = true,
}: {
  className?: string;
  showText?: boolean;
}) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <div className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-kostyuk-primary to-kostyuk-secondary text-white shadow-lg shadow-kostyuk-primary/30">
        <Building2 className="size-5" />
      </div>
      {showText && (
        <span
          className="text-xl tracking-tight text-slate-900"
          style={{ fontFamily: "var(--font-heading)", fontWeight: 700 }}
        >
          Kostyuk
        </span>
      )}
    </div>
  );
}
