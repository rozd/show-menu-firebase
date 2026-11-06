export interface TestConfig {
  targetApiUrl: string;
  firestoreEmulatorHost: string;
  authEmulatorHost: string;
  projectId: string;
}

export function loadConfig(): TestConfig {
  const projectId = process.env.FIREBASE_PROJECT_ID || process.env.GOOGLE_CLOUD_PROJECT || "show-menu-dev";
  const firestoreEmulatorHost = process.env.FIRESTORE_EMULATOR_HOST || "127.0.0.1:9002";
  const authEmulatorHost = process.env.FIREBASE_AUTH_EMULATOR_HOST || "127.0.0.1:9099";

  // Defaults to the local Vapor backend; override with TARGET_API_URL (e.g. a Cloud Run URL).
  const targetApiUrl = process.env.TARGET_API_URL || "http://127.0.0.1:8080/api/v1";

  // Ensure emulator host variables are set in environment for Firebase SDKs
  process.env.FIRESTORE_EMULATOR_HOST = firestoreEmulatorHost;
  process.env.FIREBASE_AUTH_EMULATOR_HOST = authEmulatorHost;
  process.env.GCLOUD_PROJECT = projectId;

  return {
    targetApiUrl: targetApiUrl.replace(/\/+$/, ""),
    firestoreEmulatorHost,
    authEmulatorHost,
    projectId,
  };
}

export const config = loadConfig();
