import {DomainEvent} from "../../../../../lib/ddd/events/domain-event.contract";
import {PlanEventType} from "./plan.event-type";
import {PlanId} from "../entity/plan.entity";

export class PlanCreatedEvent extends DomainEvent<PlanEventType, PlanCreatedEventPayload> {
  constructor(payload: PlanCreatedEventPayload) {
    super("plan.created", payload);
  }
}

export interface PlanCreatedEventPayload {
  planId: PlanId;
}
