import {EventDispatcher} from "../../lib/ddd/events/event-dispatcher.contract";
import {EventType} from "../core/events/event-type";
import users from "../modules/users/infrastructure/triggers/user.triggers";

export default function registerTriggers(dispatcher: EventDispatcher<EventType>) {
  return {
    ...users(dispatcher)
  }
}
