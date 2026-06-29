/**
 * database.ts
 *
 * Appwrite Database service for Kostyuk.
 * Handles room CRUD and user document queries.
 *
 * Collections (from Backend Context):
 *   users, rooms, payments
 */

import { ID, Query } from "appwrite";
import { databases } from "./client";
import type { Models } from "appwrite";

// ─── Constants ──────────────────────────────────────────────────────────────

export const DB_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID as string;

export const COLLECTIONS = {
  USERS: "users",
  ROOMS: "rooms",
  PAYMENTS: "payments",
} as const;

export type CollectionKey = keyof typeof COLLECTIONS;

// ─── Room Types ─────────────────────────────────────────────────────────────

export interface RoomDocument {
  userId: string;
  roomName: string;
  price: number;
  status: string;
  description: string;
  images: string[];
}

// ─── Room CRUD ──────────────────────────────────────────────────────────────

/**
 * List all rooms for a given user, ordered newest first.
 */
export async function listUserRooms(userId: string): Promise<Models.Document[]> {
  const res = await databases.listDocuments(DB_ID, COLLECTIONS.ROOMS, [
    Query.equal("userId", userId),
    Query.orderDesc("$createdAt"),
    Query.limit(100),
  ]);
  return res.documents;
}

/**
 * Create a new room document.
 */
export async function createRoom(
  data: RoomDocument,
): Promise<Models.Document> {
  return databases.createDocument(DB_ID, COLLECTIONS.ROOMS, ID.unique(), data);
}

/**
 * Update an existing room document.
 */
export async function updateRoom(
  roomId: string,
  data: Partial<Omit<RoomDocument, "userId">>,
): Promise<Models.Document> {
  return databases.updateDocument(DB_ID, COLLECTIONS.ROOMS, roomId, data);
}

/**
 * Delete a room document.
 */
export async function deleteRoom(roomId: string): Promise<void> {
  await databases.deleteDocument(DB_ID, COLLECTIONS.ROOMS, roomId);
}

/**
 * Count rooms for a given user. Used for free plan limit checks.
 */
export async function countUserRooms(userId: string): Promise<number> {
  const res = await databases.listDocuments(DB_ID, COLLECTIONS.ROOMS, [
    Query.equal("userId", userId),
    Query.limit(1),
  ]);
  return res.total;
}

// ─── Payment Types ──────────────────────────────────────────────────────────

export interface PaymentDocument {
  userId: string;
  userName: string;
  userEmail: string;
  amount: number;
  paymentMethod: string;
  proofImage: string;
  status: string;
  verifiedAt?: string;
}

// ─── Payment CRUD ───────────────────────────────────────────────────────────

/**
 * Create a new payment submission document.
 */
export async function createPayment(
  data: PaymentDocument,
): Promise<Models.Document> {
  return databases.createDocument(DB_ID, COLLECTIONS.PAYMENTS, ID.unique(), data);
}

/**
 * List all payments (for Administrators).
 */
export async function listAllPayments(): Promise<Models.Document[]> {
  const res = await databases.listDocuments(DB_ID, COLLECTIONS.PAYMENTS, [
    Query.orderDesc("$createdAt"),
    Query.limit(100),
  ]);
  return res.documents;
}

/**
 * List payments submitted by a specific user.
 */
export async function listUserPayments(userId: string): Promise<Models.Document[]> {
  const res = await databases.listDocuments(DB_ID, COLLECTIONS.PAYMENTS, [
    Query.equal("userId", userId),
    Query.orderDesc("$createdAt"),
    Query.limit(50),
  ]);
  return res.documents;
}

/**
 * Update the verification status of a payment.
 */
export async function updatePaymentStatus(
  paymentId: string,
  status: "approved" | "rejected",
  verifiedAt: string,
): Promise<Models.Document> {
  return databases.updateDocument(DB_ID, COLLECTIONS.PAYMENTS, paymentId, {
    status,
    verifiedAt,
  });
}

// ─── User Metadata Helper ───────────────────────────────────────────────────

/**
 * List all users metadata documents (for Administrators).
 */
export async function listAllUsers(): Promise<Models.Document[]> {
  const res = await databases.listDocuments(DB_ID, COLLECTIONS.USERS, [
    Query.limit(100),
  ]);
  return res.documents;
}

/**
 * Update a user's subscription plan by their userId.
 */
export async function updateUserPlanByUserId(
  userId: string,
  plan: "free" | "premium",
  subscriptionStatus: "active" | "expired",
): Promise<void> {
  const res = await databases.listDocuments(DB_ID, COLLECTIONS.USERS, [
    Query.equal("userId", userId),
    Query.limit(1),
  ]);
  if (res.documents.length > 0) {
    const docId = res.documents[0].$id;
    await databases.updateDocument(DB_ID, COLLECTIONS.USERS, docId, {
      plan,
      subscriptionStatus,
    });
  }
}

// Re-export for direct use where needed.
export { databases };
