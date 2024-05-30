import * as admin from "firebase-admin";
import {onRequest} from "firebase-functions/v2/https";
import * as logger from "firebase-functions/logger";
import app from "./app";
import registerHandlers from "./app/triggers/handlers";
import registerTriggers from "./app/triggers/triggers";
import * as context from "./app/core/context";

logger.info("Initializing Firebase Admin SDK");
admin.initializeApp();
logger.info("Firebase Admin SDK initialized");

registerHandlers(context.dispatcher);
export const triggers = registerTriggers(context.dispatcher);

export default onRequest({}, app);
