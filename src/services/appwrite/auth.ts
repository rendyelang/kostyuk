/**
 * auth.ts
 *
 * Appwrite authentication service for Kostyuk.
 * Handles register, login, logout, session persistence, and user document sync.
 */

import { ID, Query } from "appwrite";
import { account, databases } from "./client";
import { DB_ID, COLLECTIONS } from "./database";
import type { Models } from "appwrite";

// ─── Types ──────────────────────────────────────────────────────────────────

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface UserDocument {
  userId: string;
  isAdmin: boolean;
  plan: string;
  subscriptionStatus: string;
}

// ─── Auth Methods ───────────────────────────────────────────────────────────

/**
 * Register a new user account.
 * 1. Creates the Appwrite account
 * 2. Creates an email/password session
 * 3. Creates a user document in the `users` collection
 */
export async function register(payload: RegisterPayload): Promise<Models.User<Models.Preferences>> {
  const { name, email, password } = payload;

  // Create the Appwrite account
  await account.create(ID.unique(), email, password, name);

  // Immediately sign in
  await account.createEmailPasswordSession(email, password);

  // Get the newly created account
  const user = await account.get();

  // Create the user metadata document in the users collection
  await databases.createDocument(DB_ID, COLLECTIONS.USERS, ID.unique(), {
    userId: user.$id,
    isAdmin: false,
    plan: "free",
    subscriptionStatus: "active",
  } satisfies UserDocument);

  return user;
}

/**
 * Log in with email and password.
 */
export async function login(payload: LoginPayload): Promise<Models.User<Models.Preferences>> {
  const { email, password } = payload;
  await account.createEmailPasswordSession(email, password);
  return account.get();
}

/**
 * Log out the current session.
 */
export async function logout(): Promise<void> {
  await account.deleteSession("current");
}

/**
 * Fetch the currently authenticated user account.
 * Returns null if no active session exists.
 */
export async function getCurrentUser(): Promise<Models.User<Models.Preferences> | null> {
  try {
    return await account.get();
  } catch {
    return null;
  }
}

/**
 * Fetch the user metadata document from the `users` collection.
 * Returns the document or null if not found.
 */
export async function getUserDocument(
  userId: string,
): Promise<(Models.Document & UserDocument) | null> {
  try {
    const res = await databases.listDocuments(DB_ID, COLLECTIONS.USERS, [
      Query.equal("userId", userId),
      Query.limit(1),
    ]);
    if (res.documents.length > 0) {
      return res.documents[0] as Models.Document & UserDocument;
    }
    // Self-healing fallback: if document is missing (e.g., registered before permissions were enabled), create it now.
    const newDoc = await databases.createDocument(
      DB_ID,
      COLLECTIONS.USERS,
      ID.unique(),
      {
        userId,
        isAdmin: false,
        plan: "free",
        subscriptionStatus: "active",
      } satisfies UserDocument,
    );
    return newDoc as Models.Document & UserDocument;
  } catch {
    return null;
  }
}
