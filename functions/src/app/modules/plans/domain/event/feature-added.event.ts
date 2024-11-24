import {DomainEvent} from "../../../../../lib/ddd/events/domain-event.contract";
import {FeatureId} from "../entity/feature.entity";
import {FeatureEventType} from "./feature.event-type";

export class FeatureAddedEvent extends DomainEvent<FeatureEventType, FeatureAddedEventPayload> {
  constructor(payload: FeatureAddedEventPayload) {
    super("feature.added", payload);
  }
}

export interface FeatureAddedEventPayload {
  featureId: FeatureId;
}
