import { useMemo, useState } from "react";
import { Navigate } from "react-router";
import { Check, Clock, Eye, Receipt, Users, X } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "./PageHeader";
import { GlassCard } from "../common/GlassCard";
import { EmptyState } from "../common/EmptyState";
import { PaymentStatusBadge } from "../common/StatusBadge";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { useStore } from "../../lib/store";
import { formatIDR } from "../../lib/constants";
import type { Payment } from "../../lib/types";

function StatCard({
  icon: Icon,
  label,
  value,
  tint,
}: {
  icon: LucideIcon;
  label: string;
  value: number;
  tint: string;
}) {
  return (
    <GlassCard className="flex items-center gap-4 p-5">
      <div className={`flex size-11 items-center justify-center rounded-2xl ${tint}`}>
        <Icon className="size-5" />
      </div>
      <div>
        <p className="text-sm text-slate-500">{label}</p>
        <p className="text-slate-900" style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "1.5rem" }}>
          {value}
        </p>
      </div>
    </GlassCard>
  );
}

export function Billing() {
  const { currentUser, payments, users, approvePayment, rejectPayment } = useStore();
  const [proofPayment, setProofPayment] = useState<Payment | null>(null);

  const activeSubscribers = useMemo(
    () => users.filter((u) => u.plan === "premium" && !u.isAdmin).length,
    [users],
  );

  const ordered = useMemo(
    () =>
      [...payments].sort((a, b) => {
        // pending first, then most recent
        if (a.status === "pending" && b.status !== "pending") return -1;
        if (b.status === "pending" && a.status !== "pending") return 1;
        return b.createdAt.localeCompare(a.createdAt);
      }),
    [payments],
  );

  if (!currentUser?.isAdmin) {
    return <Navigate to="/dashboard" replace />;
  }

  const pending = payments.filter((p) => p.status === "pending");
  const approved = payments.filter((p) => p.status === "approved");
  const rejected = payments.filter((p) => p.status === "rejected");

  const handleApprove = (p: Payment) => {
    approvePayment(p.id);
    toast.success(`Premium activated for ${p.userName}.`);
  };
  const handleReject = (p: Payment) => {
    rejectPayment(p.id);
    toast.success(`Payment from ${p.userName} rejected.`);
  };

  return (
    <div>
      <PageHeader
        title="Billing"
        subtitle="Review and verify premium payment proofs."
      />

      <div className="mb-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Users} label="Active Subscribers" value={activeSubscribers} tint="bg-kostyuk-accent/40 text-kostyuk-primary" />
        <StatCard icon={Clock} label="Pending" value={pending.length} tint="bg-warning/15 text-warning" />
        <StatCard icon={Check} label="Approved" value={approved.length} tint="bg-success/15 text-success" />
        <StatCard icon={X} label="Rejected" value={rejected.length} tint="bg-danger/15 text-danger" />
      </div>

      <GlassCard className="p-6">
        <h2 className="mb-4" style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "1.125rem" }}>
          Payment Requests
        </h2>

        {ordered.length === 0 ? (
          <EmptyState
            icon={Receipt}
            title="No payments yet"
            description="Premium payment proofs submitted by users will appear here for review."
          />
        ) : (
          <div className="space-y-3">
            {ordered.map((p) => (
              <div
                key={p.id}
                className="flex flex-wrap items-center gap-4 rounded-2xl border border-white/40 bg-white/40 p-4"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-slate-800" style={{ fontWeight: 600 }}>
                    {p.userName}
                  </p>
                  <p className="truncate text-sm text-slate-500">{p.userEmail}</p>
                </div>
                <div className="text-right">
                  <p className="text-slate-800" style={{ fontWeight: 600 }}>
                    {formatIDR(p.amount)}
                  </p>
                  <p className="text-xs text-slate-500">{p.paymentMethod.toUpperCase()}</p>
                </div>
                <PaymentStatusBadge status={p.status} />
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl bg-white/50"
                    onClick={() => setProofPayment(p)}
                  >
                    <Eye className="size-3.5" /> Proof
                  </Button>
                  {p.status === "pending" && (
                    <>
                      <Button
                        size="sm"
                        className="rounded-xl bg-success text-white hover:bg-success/90"
                        onClick={() => handleApprove(p)}
                      >
                        <Check className="size-3.5" /> Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="rounded-xl bg-white/50 text-danger hover:text-danger"
                        onClick={() => handleReject(p)}
                      >
                        <X className="size-3.5" /> Reject
                      </Button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </GlassCard>

      <Dialog open={!!proofPayment} onOpenChange={(o) => !o && setProofPayment(null)}>
        <DialogContent className="glass-strong rounded-3xl border-none sm:max-w-md">
          <DialogHeader>
            <DialogTitle style={{ fontFamily: "var(--font-heading)" }}>
              Payment Proof
            </DialogTitle>
          </DialogHeader>
          {proofPayment && (
            <div className="space-y-3">
              <div className="text-sm text-slate-600">
                <p>{proofPayment.userName} — {formatIDR(proofPayment.amount)}</p>
                <p className="text-xs">{proofPayment.paymentMethod.toUpperCase()}</p>
              </div>
              <ImageWithFallback
                src={proofPayment.proofImage}
                alt="Payment proof"
                className="max-h-[55vh] w-full rounded-xl bg-white/60 object-contain"
              />
              {proofPayment.status === "pending" && (
                <div className="flex gap-2 pt-1">
                  <Button
                    className="flex-1 rounded-xl bg-success text-white hover:bg-success/90"
                    onClick={() => {
                      handleApprove(proofPayment);
                      setProofPayment(null);
                    }}
                  >
                    <Check className="size-4" /> Approve
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1 rounded-xl bg-white/50 text-danger hover:text-danger"
                    onClick={() => {
                      handleReject(proofPayment);
                      setProofPayment(null);
                    }}
                  >
                    <X className="size-4" /> Reject
                  </Button>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
