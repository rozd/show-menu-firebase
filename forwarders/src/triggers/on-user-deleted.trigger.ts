import * as functions from "firebase-functions/v1";
import {USER_DELETED_TYPE} from "../lib/cloudevents/cloudevents-formatter";
import {forwardAuthEvent} from "../lib/forward";

/** Auth emulator `onDelete` → Vapor webhook (`user.v1.deleted`). */
export const onUserDeleted = functions.auth.user().onDelete(
  (user, context) => forwardAuthEvent(user, context, USER_DELETED_TYPE),
);
