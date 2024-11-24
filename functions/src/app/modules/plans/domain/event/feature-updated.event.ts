import {DomainEvent} from "../../../../../lib/ddd/events/domain-event.contract";
import {FeatureId} from "../entity/feature.entity";
import {FeatureEventType} from "./feature.event-type";

export class FeatureUpdatedEvent extends DomainEvent<FeatureEventType, FeatureUpdatedEventPayload> {
  constructor(payload: FeatureUpdatedEventPayload) {
    super("feature.updated", payload);
  }
}

export interface FeatureUpdatedEventPayload {
  featureId: FeatureId;
}
