import * as functions from "firebase-functions";
import {log} from "firebase-functions/logger";
import {
  InfrastructureEventDispatcher
} from "../../../../../lib/ddd/events/infrastructure-event-broker.contract";

export default function (dispatcher: InfrastructureEventDispatcher) {
  return {
    userOnCreated: functions.auth.user().onCreate(async (user) => {
      log(">>> User created", user.uid);
      dispatcher.dispatch({
        type: "user.created",
        payload: {
          userId: user.uid,
          email: user.email,
        },
      });
    })
  }
}

