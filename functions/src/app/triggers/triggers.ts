import users from "../modules/users/infrastructure/triggers/user.triggers";
import subscriptions
  from "../modules/subscriptions/infrastructure/triggers/subscription.triggers";
import purchases
  from "../modules/purchases/infrastructure/triggers/purchase.triggers";
import accounts
  from "../modules/accounts/infrastructure/triggers/account.triggers";
import {
  InfrastructureEventDispatcher
} from "../../lib/ddd/events/infrastructure-event-broker.contract";

export function registerInfrastructureEventTriggers(dispatcher: InfrastructureEventDispatcher) {
  return {
    ...users(dispatcher),
    ...accounts(dispatcher),
    ...purchases(dispatcher),
    ...subscriptions(dispatcher),
  }
}
