import {DomainEvent} from "../../../../../lib/ddd/events/domain-event.contract";
import {PlanEventType} from "./plan.event-type";
import {PlanId} from "../entity/plan.entity";

export class PlanDeactivatedEvent extends DomainEvent<PlanEventType, PlanDeactivatedEventPayload> {
  constructor(payload: PlanDeactivatedEventPayload) {
    super("plan.deactivated", payload);
  }
}

export interface PlanDeactivatedEventPayload {
  planId: PlanId;
}
