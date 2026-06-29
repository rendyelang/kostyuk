// Core domain types for Kostyuk. Field names mirror the Appwrite collections
// defined in the Backend Context document so the backend maps 1:1.

export type Plan = "free" | "premium";

export type SubscriptionStatus = "active" | "expired";

export type RoomStatus = "available" | "occupied";

export type PaymentStatus = "pending" | "approved" | "rejected";

export type PaymentMethod = "DANA" | "QRIS";

export interface User {
  id: string;
  name: string;
  email: string;
  isAdmin: boolean;
  plan: Plan;
  subscriptionStatus: SubscriptionStatus;
  createdAt: string;
}

export interface Room {
  id: string;
  userId: string;
  roomName: string;
  price: number;
  status: RoomStatus;
  description: string;
  images: string[]; // Appwrite Storage file IDs
  createdAt: string;
}

export interface Payment {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  amount: number;
  paymentMethod: PaymentMethod;
  proofImage: string;
  status: PaymentStatus;
  createdAt: string;
  verifiedAt: string | null;
}
