import * as functions from "firebase-functions";
import {log} from "firebase-functions/logger";
import {EventType} from "../../../../core/events/event-type";
import {
  EventDispatcher
} from "../../../../../lib/ddd/events/event-dispatcher.contract";
import {UserCreatedEventPayload} from "../event/user-created.event";

export default function (dispatcher: EventDispatcher<EventType>) {
  return {
    userOnCreated: functions.auth.user().onCreate(async (user) => {
      log(">>> User created", user.uid);
      dispatcher.dispatch<UserCreatedEventPayload>({
        type: "user.created",
        payload: {
          userId: user.uid,
          email: user.email,
        },
      });
    })
  }
}

