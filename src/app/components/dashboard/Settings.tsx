import { Navigate } from "react-router";
import { Mail, ShieldCheck, Smartphone, User } from "lucide-react";
import { PageHeader } from "./PageHeader";
import { GlassCard } from "../common/GlassCard";
import { useStore } from "../../lib/store";
import { PAYMENT_INFO, PREMIUM_PRICE, formatIDR } from "../../lib/constants";

function Row({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof User;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-4 border-b border-white/30 px-6 py-4 last:border-0">
      <div className="flex size-10 items-center justify-center rounded-xl bg-kostyuk-accent/40 text-kostyuk-primary">
        <Icon className="size-5" />
      </div>
      <div>
        <p className="text-xs text-slate-500">{label}</p>
        <p className="text-slate-800" style={{ fontWeight: 600 }}>{value}</p>
      </div>
    </div>
  );
}

export function Settings() {
  const { currentUser } = useStore();

  if (!currentUser?.isAdmin) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div>
      <PageHeader title="Settings" subtitle="Account and payment configuration." />

      <div className="grid gap-6 lg:grid-cols-2">
        <GlassCard className="overflow-hidden">
          <div className="px-6 pt-5">
            <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "1.125rem" }}>
              Administrator Account
            </h2>
          </div>
          <div className="mt-2">
            <Row icon={User} label="Name" value={currentUser.name} />
            <Row icon={Mail} label="Email" value={currentUser.email} />
            <Row icon={ShieldCheck} label="Role" value="Administrator" />
          </div>
        </GlassCard>

        <GlassCard className="overflow-hidden">
          <div className="px-6 pt-5">
            <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "1.125rem" }}>
              Payment Details
            </h2>
          </div>
          <div className="mt-2">
            <Row icon={Smartphone} label="DANA Number" value={PAYMENT_INFO.danaNumber} />
            <Row icon={User} label="Recipient Name" value={PAYMENT_INFO.recipientName} />
            <Row icon={ShieldCheck} label="Premium Price" value={`${formatIDR(PREMIUM_PRICE)} / month`} />
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
