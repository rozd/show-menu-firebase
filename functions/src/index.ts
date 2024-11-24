import * as admin from "firebase-admin";
import {onRequest} from "firebase-functions/v2/https";
import * as logger from "firebase-functions/logger";
import app from "./app";
import registerDomainEventHandlers, {
  registerInfrastructureEventHandlers
} from "./app/triggers/handlers";
import {registerInfrastructureEventTriggers} from "./app/triggers/triggers";
import context from "./app/core/context";

logger.info("Initializing Firebase Admin SDK");
admin.initializeApp();
logger.info("Firebase Admin SDK initialized");

registerDomainEventHandlers(context().dispatcher);

registerInfrastructureEventHandlers(context().broker);
export const triggers = registerInfrastructureEventTriggers(context().infrastructureDispatcher);

export default onRequest({}, app);
