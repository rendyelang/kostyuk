import { cn } from "../ui/utils";
import type { PaymentStatus, RoomStatus } from "../../lib/types";

const roomStyles: Record<RoomStatus, string> = {
  available: "bg-success/15 text-success border-success/20",
  occupied: "bg-warning/15 text-warning border-warning/25",
};

const roomLabels: Record<RoomStatus, string> = {
  available: "Available",
  occupied: "Occupied",
};

export function RoomStatusBadge({ status }: { status: RoomStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs",
        roomStyles[status],
      )}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {roomLabels[status]}
    </span>
  );
}

const paymentStyles: Record<PaymentStatus, string> = {
  pending: "bg-warning/15 text-warning border-warning/25",
  approved: "bg-success/15 text-success border-success/20",
  rejected: "bg-danger/15 text-danger border-danger/20",
};

const paymentLabels: Record<PaymentStatus, string> = {
  pending: "Pending Verification",
  approved: "Approved",
  rejected: "Rejected",
};

export function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs",
        paymentStyles[status],
      )}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {paymentLabels[status]}
    </span>
  );
}
