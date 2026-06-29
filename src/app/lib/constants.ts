// Static business configuration for the Kostyuk MVP.

export const FREE_ROOM_LIMIT = 3;

export const PREMIUM_PRICE = 29000; // IDR / month

// Manual payment details shown in the Payment Modal.
export const PAYMENT_INFO = {
  danaNumber: "085817907856",
  recipientName: "Rendy Elang Lesmana",
  // Static QRIS placeholder image (optional channel per PRD).
  qrisLabel: "Scan to pay via any QRIS app",
};

// Administrator is determined by the isAdmin flag, seeded on this account.
export const ADMIN_EMAIL = "rendyelangg@gmail.com";

export function formatIDR(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}
