import * as logger from "firebase-functions/logger";
import type {UserRecord} from "firebase-admin/auth";
import {
  buildCloudEventsHeaders,
  mapUserRecordToAuthEventData,
  TriggerContext,
} from "./cloudevents/cloudevents-formatter";

export const DEFAULT_BACKEND_WEBHOOK_URL =
  "http://localhost:8080/api/v1/events/eventarc";

export interface ForwardOptions {
  /** Defaults to `BACKEND_WEBHOOK_URL`, then `http://localhost:8080/api/v1/events/eventarc`. */
  backendUrl?: string;
  /** Defaults to `GCLOUD_PROJECT`, then `show-menu-dev`. */
  projectId?: string;
  /** Injectable for tests. */
  fetchImpl?: typeof fetch;
}

/**
 * POSTs an auth event to the Vapor webhook as a binary-mode CloudEvent. The
 * emulator has no metadata server, so no `Authorization` header is sent (the
 * backend skips OIDC verification in emulator mode). Failures are logged, never
 * thrown: a throw would make the emulator retry/dead-letter the trigger.
 */
export async function forwardAuthEvent(
  user: UserRecord,
  context: TriggerContext,
  ceType: string,
  options: ForwardOptions = {},
): Promise<void> {
  const backendUrl = options.backendUrl ??
    process.env.BACKEND_WEBHOOK_URL ?? DEFAULT_BACKEND_WEBHOOK_URL;
  const projectId = options.projectId ??
    process.env.GCLOUD_PROJECT ?? "show-menu-dev";
  const doFetch = options.fetchImpl ?? fetch;

  const headers = buildCloudEventsHeaders(projectId, user.uid, ceType, context);
  const body = mapUserRecordToAuthEventData(user);

  logger.info(`Forwarding ${ceType} for user ${user.uid} to ${backendUrl}`);
  try {
    const response = await doFetch(backendUrl, {
      method: "POST",
      headers: headers as unknown as Record<string, string>,
      body: JSON.stringify(body),
    });
    if (!response.ok) {
      logger.error(`Backend returned ${response.status}: ${await response.text()}`);
    } else {
      logger.info(`Event forwarded successfully for user ${user.uid}`);
    }
  } catch (error) {
    logger.error("Failed to forward event to backend", {
      error: error instanceof Error ? error.message : String(error),
      uid: user.uid,
      url: backendUrl,
    });
  }
}
