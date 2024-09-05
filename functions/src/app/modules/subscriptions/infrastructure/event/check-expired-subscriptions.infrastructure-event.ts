import {
  InfrastructureEvent
} from "../../../../../lib/ddd/events/infrastructure-event.contract";
import {
  InfrastructureEventType
} from "../../../../core/events/infrastructure-event-type";

export class CheckExpiredSubscriptionsInfrastructureEvent extends InfrastructureEvent<InfrastructureEventType, CheckExpiredSubscriptionsEventPayload>{
  constructor(payload: CheckExpiredSubscriptionsEventPayload) {
    super("subscription.check-expired", payload);
  }
}

export interface CheckExpiredSubscriptionsEventPayload {
}
