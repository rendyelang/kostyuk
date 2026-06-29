/**
 * storage.ts
 *
 * Appwrite Storage service for Kostyuk.
 * Handles image upload, deletion, and URL generation.
 *
 * Buckets (from Backend Context):
 *   room-images    — public, stores room photos
 *   payment-proofs — private, stores payment proof uploads
 */

import { ID, Permission, Role } from "appwrite";
import { storage } from "./client";

// ─── Bucket ID Constants ──────────────────────────────────────────────────────

export const BUCKETS = {
  ROOM_IMAGES: "room-images",
  PAYMENT_PROOFS: "payment-proofs",
} as const;

export type BucketKey = keyof typeof BUCKETS;

// ─── Image Upload ───────────────────────────────────────────────────────────

/**
 * Upload a single image file to the room-images bucket.
 * Returns the created file's ID.
 */
export async function uploadRoomImage(file: File): Promise<string> {
  const result = await storage.createFile(
    BUCKETS.ROOM_IMAGES,
    ID.unique(),
    file,
    [Permission.read(Role.any())]
  );
  return result.$id;
}

/**
 * Upload multiple image files to the room-images bucket.
 * Returns an array of file IDs.
 */
export async function uploadRoomImages(files: File[]): Promise<string[]> {
  const uploads = files.map((file) => uploadRoomImage(file));
  return Promise.all(uploads);
}

// ─── File Deletion ──────────────────────────────────────────────────────────

/**
 * Delete a single file from the room-images bucket.
 */
export async function deleteRoomImage(fileId: string): Promise<void> {
  try {
    await storage.deleteFile(BUCKETS.ROOM_IMAGES, fileId);
  } catch {
    // Silently ignore if file doesn't exist (already deleted)
  }
}

/**
 * Delete multiple files from the room-images bucket.
 */
export async function deleteRoomImages(fileIds: string[]): Promise<void> {
  await Promise.all(fileIds.map((id) => deleteRoomImage(id)));
}

// ─── URL Generation ─────────────────────────────────────────────────────────

/**
 * Get a preview URL for a room image with optional dimensions.
 * Works for the public room-images bucket.
 */
export function getFilePreviewUrl(
  fileId: string,
  width?: number,
  height?: number,
): string {
  return storage.getFilePreview(
    BUCKETS.ROOM_IMAGES,
    fileId,
    width,
    height,
  ).toString();
}

/**
 * Get the full-resolution view URL for a room image.
 */
export function getFileViewUrl(fileId: string): string {
  return storage.getFileView(BUCKETS.ROOM_IMAGES, fileId).toString();
}

/**
 * Convenience helper: converts a file ID to a displayable URL.
 * If the value is already a URL (http/blob/data), returns it as-is.
 */
export function getImageUrl(fileId: string): string {
  if (
    !fileId ||
    fileId.startsWith("http") ||
    fileId.startsWith("data:") ||
    fileId.startsWith("blob:")
  ) {
    return fileId;
  }
  return getFileViewUrl(fileId);
}

/**
 * Upload a payment proof image to the payment-proofs bucket.
 * Returns the created file ID.
 */
export async function uploadPaymentProof(file: File): Promise<string> {
  const result = await storage.createFile(
    BUCKETS.PAYMENT_PROOFS,
    ID.unique(),
    file,
    [Permission.read(Role.any())]
  );
  return result.$id;
}

/**
 * Get a viewable URL for a payment proof file.
 */
export function getPaymentProofUrl(fileId: string): string {
  if (
    !fileId ||
    fileId.startsWith("http") ||
    fileId.startsWith("data:") ||
    fileId.startsWith("blob:")
  ) {
    return fileId;
  }
  return storage.getFileView(BUCKETS.PAYMENT_PROOFS, fileId).toString();
}

// Re-export the shared storage instance.
export { storage };
