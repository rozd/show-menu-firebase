import * as functions from "firebase-functions/v1";
import {USER_CREATED_TYPE} from "../lib/cloudevents/cloudevents-formatter";
import {forwardAuthEvent} from "../lib/forward";

/** Auth emulator `onCreate` → Vapor webhook (`user.v1.created`). */
export const onUserCreated = functions.auth.user().onCreate(
  (user, context) => forwardAuthEvent(user, context, USER_CREATED_TYPE),
);
