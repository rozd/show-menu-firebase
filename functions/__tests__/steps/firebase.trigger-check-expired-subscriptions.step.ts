import context from "../../src/app/core/context";
import {
  CheckExpiredSubscriptionsInfrastructureEvent
} from "../../src/app/modules/subscriptions/infrastructure/event/check-expired-subscriptions.infrastructure-event";

export async function firebaseTriggerCheckExpiredSubscriptions(): Promise<void> {
  await context().infrastructureDispatcher
    .dispatch(new CheckExpiredSubscriptionsInfrastructureEvent({}));
}
