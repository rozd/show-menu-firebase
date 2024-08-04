import {DomainEvent} from "../../../../../lib/ddd/events/domain-event.contract";
import {PlanEventType} from "./plan.event-type";
import {PlanId} from "../entity/plan.entity";

export class PlanActivatedEvent extends DomainEvent<PlanEventType, PlanActivatedEventPayload> {
  constructor(payload: PlanActivatedEventPayload) {
    super("plan.activated", payload);
  }
}

export interface PlanActivatedEventPayload {
  planId: PlanId;
}
