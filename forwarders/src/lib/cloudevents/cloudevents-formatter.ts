/**
 * CloudEvents formatter for Firebase Auth events.
 *
 * Produces the same envelope as the production auth-forwarder Cloud Function
 * (show-menu-backend/cloud-functions/auth-forwarder/index.js) so the Vapor
 * backend receives identical CloudEvents locally and in production.
 *
 * Ported from fitnessart-firebase, with one deliberate difference: `ce-id` is
 * the trigger's own `context.eventId` (stable across redeliveries), not a random
 * UUID. The backend derives the integration event id from `ce-source` + `ce-id`
 * and its inbox de-duplicates on it.
 */

import type {UserRecord} from "firebase-admin/auth";

export interface CloudEventsHeaders {
  "Content-Type": "application/json";
  "ce-specversion": "1.0";
  "ce-type": string;
  "ce-source": string;
  "ce-id": string;
  "ce-time": string;
  "ce-subject": string;
}

/** Matches the backend's `AuthEventData`. */
export interface AuthEventData {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoUrl: string | null;
  phoneNumber: string | null;
  emailVerified: boolean | null;
  disabled: boolean | null;
  metadata: {
    createTime: string | null;
  } | null;
}

/** The subset of the v1 `EventContext` the formatter reads. */
export interface TriggerContext {
  eventId?: string;
  timestamp?: string;
}

export const USER_CREATED_TYPE = "google.firebase.auth.user.v1.created";
export const USER_DELETED_TYPE = "google.firebase.auth.user.v1.deleted";

/**
 * Builds CloudEvents v1.0 binary-mode headers for an auth event.
 *
 * `ce-id` falls back to a random UUID only when the invocation has no event
 * context (calling a handler by hand), mirroring the production forwarder.
 */
export function buildCloudEventsHeaders(
  projectId: string,
  userUid: string,
  ceType: string,
  context?: TriggerContext,
): CloudEventsHeaders {
  return {
    "Content-Type": "application/json",
    "ce-specversion": "1.0",
    "ce-type": ceType,
    "ce-source": `//firebase.googleapis.com/projects/${projectId}`,
    "ce-id": context?.eventId || crypto.randomUUID(),
    "ce-time": context?.timestamp || new Date().toISOString(),
    "ce-subject": `users/${userUid}`,
  };
}

/**
 * Maps a Firebase `UserRecord` to the backend's `AuthEventData`, matching the
 * production auth-forwarder: `photoURL` → `photoUrl`, `metadata.creationTime` →
 * `metadata.createTime`, strings use `||` ("" → null), booleans use `??`.
 */
export function mapUserRecordToAuthEventData(user: UserRecord): AuthEventData {
  return {
    uid: user.uid,
    email: user.email || null,
    displayName: user.displayName || null,
    photoUrl: user.photoURL || null,
    phoneNumber: user.phoneNumber || null,
    emailVerified: user.emailVerified ?? null,
    disabled: user.disabled ?? null,
    metadata: user.metadata ?
      {createTime: user.metadata.creationTime || null} :
      null,
  };
}
