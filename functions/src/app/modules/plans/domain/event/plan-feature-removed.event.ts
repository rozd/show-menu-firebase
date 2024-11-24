import {DomainEvent} from "../../../../../lib/ddd/events/domain-event.contract";
import {PlanEventType} from "./plan.event-type";
import {PlanId} from "../entity/plan.entity";
import {PlanFeature} from "../vo/plan-feature.vo";

export class PlanFeatureRemovedEvent extends DomainEvent<PlanEventType, PlanFeatureRemovedEventPayload> {
  constructor(payload: PlanFeatureRemovedEventPayload) {
    super("plan.feature.removed", payload);
  }
}

export interface PlanFeatureRemovedEventPayload {
  planId: PlanId;
  feature: PlanFeature;
}
