import {DomainEvent} from "../../../../../lib/ddd/events/domain-event.contract";
import {PlanEventType} from "./plan.event-type";
import {PlanId} from "../entity/plan.entity";

export class PlanDeletedEvent extends DomainEvent<PlanEventType, PlanDeletedEventPayload> {
  constructor(payload: PlanDeletedEventPayload) {
    super("plan.deleted", payload);
  }
}

export interface PlanDeletedEventPayload {
  planId: PlanId;
}
