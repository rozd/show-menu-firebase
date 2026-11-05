import * as functions from "firebase-functions/v1";
import {FIRESTORE_CREATED_TYPE} from "../lib/cloudevents/firestore-formatter";
import {forwardFirestoreEvent} from "../lib/forward-firestore";

/** Firestore emulator `accounts/{accountId}` onCreate → Vapor webhook (`document.v1.created`). */
export const onAccountCreated = functions.firestore
  .document("accounts/{accountId}")
  .onCreate((snapshot, context) =>
    forwardFirestoreEvent(snapshot.ref.path, snapshot.data(), context, FIRESTORE_CREATED_TYPE),
  );
