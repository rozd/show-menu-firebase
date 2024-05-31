import users from "../modules/users/infrastructure/triggers/user.triggers";
import {
  InfrastructureEventDispatcher
} from "../../lib/ddd/events/infrastructure-event-broker.contract";

export function registerInfrastructureEventTriggers(dispatcher: InfrastructureEventDispatcher) {
  return {
    ...users(dispatcher)
  }
}
