import * as logger from "firebase-functions/logger";
import type {TriggerContext} from "./cloudevents/cloudevents-formatter";
import {
  buildFirestoreCloudEventsHeaders,
  mapDocumentToEventData,
} from "./cloudevents/firestore-formatter";
import {DEFAULT_BACKEND_WEBHOOK_URL, ForwardOptions} from "./forward";

/**
 * POSTs a Firestore document event to the Vapor webhook as a binary-mode
 * CloudEvent. Like `forwardAuthEvent`: no `Authorization` (emulator only), and
 * failures are logged, never thrown.
 */
export async function forwardFirestoreEvent(
  documentPath: string,
  data: Record<string, unknown> | undefined,
  context: TriggerContext,
  ceType: string,
  options: ForwardOptions = {},
): Promise<void> {
  const backendUrl = options.backendUrl ??
    process.env.BACKEND_WEBHOOK_URL ?? DEFAULT_BACKEND_WEBHOOK_URL;
  const projectId = options.projectId ??
    process.env.GCLOUD_PROJECT ?? "show-menu-dev";
  const doFetch = options.fetchImpl ?? fetch;

  const headers = buildFirestoreCloudEventsHeaders(projectId, documentPath, ceType, context);
  const body = mapDocumentToEventData(documentPath, data);

  logger.info(`Forwarding ${ceType} for ${documentPath} to ${backendUrl}`);
  try {
    const response = await doFetch(backendUrl, {
      method: "POST",
      headers: headers as unknown as Record<string, string>,
      body: JSON.stringify(body),
    });
    if (!response.ok) {
      logger.error(`Backend returned ${response.status}: ${await response.text()}`);
    } else {
      logger.info(`Event forwarded successfully for ${documentPath}`);
    }
  } catch (error) {
    logger.error("Failed to forward event to backend", {
      error: error instanceof Error ? error.message : String(error),
      path: documentPath,
      url: backendUrl,
    });
  }
}
