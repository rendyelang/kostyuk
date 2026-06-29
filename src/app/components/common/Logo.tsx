import { cn } from "../ui/utils";

export function Logo({ className, showText = true }: { className?: string; showText?: boolean }) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <img src="/kostyuk-logo.png" alt="Kostyuk Logo" className="h-9 lg:h-11 w-auto object-contain" />
      {showText && (
        <span className="text-xl tracking-tight text-slate-900" style={{ fontFamily: "var(--font-heading)", fontWeight: 700 }}>
          KostYuk
        </span>
      )}
    </div>
  );
}
