import {
  InfrastructureEventDispatcher
} from "../../../../../lib/ddd/events/infrastructure-event-broker.contract";
import {
  CheckExpiredSubscriptionsInfrastructureEvent
} from "../event/check-expired-subscriptions.infrastructure-event";
import {onSchedule} from "firebase-functions/v2/scheduler";

export default function (dispatcher: InfrastructureEventDispatcher) {
  return {
    onCheckExpiredSubscriptions: onSchedule("every 1 minutes", async event => {
      dispatcher.dispatch(new CheckExpiredSubscriptionsInfrastructureEvent({}));
    }),
  }
}
