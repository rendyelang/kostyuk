/**
 * index.ts
 *
 * Barrel export for the Appwrite service layer.
 *
 * Usage:
 *   import { account, databases, storage } from "@/services/appwrite";
 *   import { login, logout, register } from "@/services/appwrite";
 *   import { COLLECTIONS, DB_ID } from "@/services/appwrite";
 *   import { BUCKETS, getImageUrl } from "@/services/appwrite";
 */

// Core client & service instances
export { client, account, databases, storage } from "./client";

// Auth
export {
  register,
  login,
  logout,
  getCurrentUser,
  getUserDocument,
} from "./auth";
export type { RegisterPayload, LoginPayload, UserDocument } from "./auth";

// Database
export {
  DB_ID,
  COLLECTIONS,
  listUserRooms,
  createRoom,
  updateRoom,
  deleteRoom,
  countUserRooms,
} from "./database";
export type { CollectionKey, RoomDocument } from "./database";

// Storage
export {
  BUCKETS,
  uploadRoomImage,
  uploadRoomImages,
  deleteRoomImage,
  deleteRoomImages,
  getFilePreviewUrl,
  getFileViewUrl,
  getImageUrl,
} from "./storage";
export type { BucketKey } from "./storage";
