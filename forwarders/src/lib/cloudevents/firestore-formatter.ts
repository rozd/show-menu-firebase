/**
 * CloudEvents formatter for Firestore document events.
 *
 * Produces the same envelope as the production firestore-forwarder Cloud Function
 * (show-menu-backend/cloud-functions/firestore-forwarder/index.js): binary-mode
 * `ce-*` headers + a `{path, documentId, data}` JSON body with `data` flattened
 * to plain JSON (Timestamps as ISO strings). `ce-id` is the trigger's own
 * `context.eventId`, stable across redeliveries (the backend's inbox dedups on it).
 */

import type {TriggerContext} from "./cloudevents-formatter";

export const FIRESTORE_CREATED_TYPE = "google.cloud.firestore.document.v1.created";

export interface FirestoreCloudEventsHeaders {
  "Content-Type": "application/json";
  "ce-specversion": "1.0";
  "ce-type": string;
  "ce-source": string;
  "ce-id": string;
  "ce-time": string;
  "ce-subject": string;
}

/** Matches the backend's `FirestoreEventData`. */
export interface FirestoreEventData {
  path: string;
  documentId: string;
  data: Record<string, unknown>;
}

export function buildFirestoreCloudEventsHeaders(
  projectId: string,
  documentPath: string,
  ceType: string,
  context?: TriggerContext,
): FirestoreCloudEventsHeaders {
  return {
    "Content-Type": "application/json",
    "ce-specversion": "1.0",
    "ce-type": ceType,
    "ce-source": `//firestore.googleapis.com/projects/${projectId}/databases/(default)`,
    "ce-id": context?.eventId || crypto.randomUUID(),
    "ce-time": context?.timestamp || new Date().toISOString(),
    "ce-subject": `documents/${documentPath}`,
  };
}

/**
 * Flattens one value of `DocumentSnapshot.data()` to plain JSON, matching the
 * production forwarder's flattening of the typed wire values:
 * Timestamp → ISO (UTC, ms); DocumentReference → its path; GeoPoint →
 * {latitude, longitude}; bytes → base64; maps/arrays recursively. Detected by
 * shape, so no firebase-admin class import is needed.
 */
export function flattenValue(value: unknown): unknown {
  if (value === null || value === undefined) return null;
  if (typeof value !== "object") return value;
  if (Array.isArray(value)) return value.map(flattenValue);
  if (value instanceof Date) return value.toISOString();
  if (value instanceof Uint8Array) return Buffer.from(value).toString("base64");

  const obj = value as Record<string, unknown>;
  if (typeof obj.toDate === "function") {
    return (obj.toDate as () => Date)().toISOString();
  }
  if (typeof obj.path === "string" && "firestore" in obj) {
    return obj.path;
  }
  if (typeof obj.latitude === "number" && typeof obj.longitude === "number" &&
      Object.keys(obj).length === 2) {
    return {latitude: obj.latitude, longitude: obj.longitude};
  }
  const out: Record<string, unknown> = {};
  for (const [key, inner] of Object.entries(obj)) {
    out[key] = flattenValue(inner);
  }
  return out;
}

export function flattenData(data: Record<string, unknown> | undefined): Record<string, unknown> {
  return flattenValue(data ?? {}) as Record<string, unknown>;
}

export function mapDocumentToEventData(
  documentPath: string,
  data: Record<string, unknown> | undefined,
): FirestoreEventData {
  return {
    path: documentPath,
    documentId: documentPath.split("/").pop() ?? "",
    data: flattenData(data),
  };
}
