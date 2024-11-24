import {DomainEvent} from "../../../../../lib/ddd/events/domain-event.contract";
import {PlanEventType} from "./plan.event-type";
import {PlanId} from "../entity/plan.entity";

export class PlanUpdatedEvent extends DomainEvent<PlanEventType, PlanUpdatedEventPayload> {
  constructor(payload: PlanUpdatedEventPayload) {
    super("plan.updated", payload);
  }
}

export interface PlanUpdatedEventPayload {
  planId: PlanId;
}
