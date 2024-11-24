import {DomainEvent} from "../../../../../lib/ddd/events/domain-event.contract";
import {FeatureId} from "../entity/feature.entity";
import {FeatureEventType} from "./feature.event-type";

export class FeatureDeletedEvent extends DomainEvent<FeatureEventType, FeatureDeletedEventPayload> {
  constructor(payload: FeatureDeletedEventPayload) {
    super("feature.deleted", payload);
  }
}

export interface FeatureDeletedEventPayload {
  featureId: FeatureId;
}
