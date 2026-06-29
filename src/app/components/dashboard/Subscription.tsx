import { useState } from "react";
import { CheckCircle2, Clock, Sparkles, XCircle } from "lucide-react";
import { PageHeader } from "./PageHeader";
import { GlassCard } from "../common/GlassCard";
import { PaymentStatusBadge } from "../common/StatusBadge";
import { Button } from "../ui/button";
import { PaymentModal } from "./PaymentModal";
import { useStore } from "../../lib/store";
import { FREE_ROOM_LIMIT, PREMIUM_PRICE, formatIDR } from "../../lib/constants";
import { cn } from "../ui/utils";

const planRows = [
  { label: "Rooms", free: `Up to ${FREE_ROOM_LIMIT}`, premium: "Unlimited" },
  { label: "Availability dashboard", free: true, premium: true },
  { label: "Multiple room images", free: true, premium: true },
  { label: "Priority support", free: false, premium: true },
];

function Cell({ value }: { value: boolean | string }) {
  if (typeof value === "string")
    return <span className="text-sm text-slate-700">{value}</span>;
  return value ? (
    <CheckCircle2 className="mx-auto size-5 text-success" />
  ) : (
    <XCircle className="mx-auto size-5 text-slate-300" />
  );
}

export function Subscription() {
  const { currentUser, myLatestPayment } = useStore();
  const [payOpen, setPayOpen] = useState(false);

  const isPremium = currentUser?.plan === "premium";
  const pending = myLatestPayment?.status === "pending";

  return (
    <div>
      <PageHeader
        title="Subscription"
        subtitle="Manage your plan and unlock unlimited rooms."
      />

      {/* Current plan */}
      <GlassCard
        strong
        className={cn(
          "mb-6 flex flex-wrap items-center justify-between gap-4 p-6",
          isPremium && "ring-2 ring-kostyuk-primary/40",
        )}
      >
        <div className="flex items-center gap-4">
          <div
            className={cn(
              "flex size-12 items-center justify-center rounded-2xl",
              isPremium
                ? "bg-gradient-to-br from-kostyuk-primary to-kostyuk-secondary text-white"
                : "bg-kostyuk-accent/40 text-kostyuk-primary",
            )}
          >
            <Sparkles className="size-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500">Current Plan</p>
            <p className="text-slate-900" style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "1.25rem" }}>
              {isPremium ? "Premium" : "Free"}
            </p>
          </div>
        </div>
        {isPremium ? (
          <span className="inline-flex items-center gap-2 rounded-full bg-success/15 px-4 py-2 text-sm text-success">
            <CheckCircle2 className="size-4" /> Active — Unlimited rooms
          </span>
        ) : pending ? (
          <span className="inline-flex items-center gap-2 rounded-full bg-warning/15 px-4 py-2 text-sm text-warning">
            <Clock className="size-4" /> Pending Verification
          </span>
        ) : (
          <Button className="rounded-xl" onClick={() => setPayOpen(true)}>
            Upgrade to Premium
          </Button>
        )}
      </GlassCard>

      {/* Pending / latest payment status */}
      {!isPremium && myLatestPayment && (
        <GlassCard className="mb-6 flex flex-wrap items-center justify-between gap-3 p-5">
          <div>
            <p className="text-sm text-slate-700" style={{ fontWeight: 600 }}>
              Latest payment — {formatIDR(myLatestPayment.amount)} via{" "}
              {myLatestPayment.paymentMethod.toUpperCase()}
            </p>
            <p className="text-xs text-slate-500">
              Submitted {new Date(myLatestPayment.createdAt).toLocaleString("id-ID")}
            </p>
          </div>
          <PaymentStatusBadge status={myLatestPayment.status} />
        </GlassCard>
      )}

      {/* Feature comparison */}
      <GlassCard className="overflow-hidden">
        <div className="grid grid-cols-3 border-b border-white/40 px-6 py-4">
          <span className="text-sm text-slate-500">Features</span>
          <span className="text-center text-sm text-slate-700" style={{ fontWeight: 600 }}>
            Free
          </span>
          <span className="text-center text-sm text-kostyuk-primary" style={{ fontWeight: 600 }}>
            Premium
          </span>
        </div>
        {planRows.map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-3 items-center border-b border-white/30 px-6 py-4 last:border-0"
          >
            <span className="text-sm text-slate-700">{row.label}</span>
            <div className="text-center"><Cell value={row.free} /></div>
            <div className="text-center"><Cell value={row.premium} /></div>
          </div>
        ))}
        <div className="grid grid-cols-3 items-center px-6 py-5">
          <span className="text-sm text-slate-500">Price</span>
          <span className="text-center text-slate-700" style={{ fontWeight: 600 }}>Rp0</span>
          <span className="text-center text-kostyuk-primary" style={{ fontWeight: 700 }}>
            {formatIDR(PREMIUM_PRICE)}
            <span className="text-xs text-slate-400"> /bln</span>
          </span>
        </div>
      </GlassCard>

      {!isPremium && !pending && (
        <div className="mt-6 flex justify-center">
          <Button size="lg" className="rounded-xl" onClick={() => setPayOpen(true)}>
            <Sparkles className="size-4" /> Upgrade to Premium
          </Button>
        </div>
      )}

      <PaymentModal open={payOpen} onOpenChange={setPayOpen} />
    </div>
  );
}
