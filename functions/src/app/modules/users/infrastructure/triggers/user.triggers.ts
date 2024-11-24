import * as functions from "firebase-functions";
import {log} from "firebase-functions/logger";
import {
  InfrastructureEventDispatcher
} from "../../../../../lib/ddd/events/infrastructure-event-broker.contract";
import {
  UserCreatedInfrastructureEvent
} from "../event/user-created.infrastructure-event";

export default function (dispatcher: InfrastructureEventDispatcher) {
  return {
    userOnCreated: functions.auth.user().onCreate(async (user) => {
      log(">>> User created", user.uid);
      await dispatcher.dispatch(new UserCreatedInfrastructureEvent({
        userId: user.uid,
        email: user.email,
      }));
    }),
  }
}

