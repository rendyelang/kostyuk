/**
 * client.ts
 *
 * Initializes the Appwrite Client exactly once and exports reusable
 * service instances (Account, Databases, Storage).
 *
 * All credentials are read from environment variables — never hardcoded.
 * Required variables:
 *   VITE_APPWRITE_ENDPOINT   — e.g. https://sgp.cloud.appwrite.io/v1
 *   VITE_APPWRITE_PROJECT_ID — the Appwrite project ID
 */

import { Client, Account, Databases, Storage } from "appwrite";

const endpoint = import.meta.env.VITE_APPWRITE_ENDPOINT as string;
const projectId = import.meta.env.VITE_APPWRITE_PROJECT_ID as string;

if (!endpoint || !projectId) {
  throw new Error(
    "[Appwrite] Missing required environment variables.\n" +
      "Please set VITE_APPWRITE_ENDPOINT and VITE_APPWRITE_PROJECT_ID in your .env file."
  );
}

// Single shared Client instance — do not create additional instances elsewhere.
const client = new Client().setEndpoint(endpoint).setProject(projectId);

// Reusable service instances built from the shared client.
const account = new Account(client);
const databases = new Databases(client);
const storage = new Storage(client);

export { client, account, databases, storage };
