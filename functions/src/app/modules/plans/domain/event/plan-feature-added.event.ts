import {DomainEvent} from "../../../../../lib/ddd/events/domain-event.contract";
import {PlanEventType} from "./plan.event-type";
import {PlanId} from "../entity/plan.entity";
import {PlanFeature} from "../vo/plan-feature.vo";

export class PlanFeatureAddedEvent extends DomainEvent<PlanEventType, PlanFeatureAddedEventPayload> {
  constructor(payload: PlanFeatureAddedEventPayload) {
    super("plan.feature.added", payload);
  }
}

export interface PlanFeatureAddedEventPayload {
  planId: PlanId;
  feature: PlanFeature;
}
