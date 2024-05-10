import * as admin from "firebase-admin";
import {onRequest} from "firebase-functions/v2/https";
import * as logger from "firebase-functions/logger";
import app from "./app";

logger.info("Initializing Firebase Admin SDK");
admin.initializeApp();
logger.info("Firebase Admin SDK initialized");

export default onRequest({}, app);
