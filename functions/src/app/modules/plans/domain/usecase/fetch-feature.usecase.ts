import {FetchFeatureContract} from "../repository/feature.contracts";
import {Feature, FeatureId} from "../entity/feature.entity";
import {FeatureEventType} from "../event/feature.event-type";
import {
  DomainEventDispatcher
} from "../../../../../lib/ddd/events/domain-event-dispatcher.contract";

export class FetchFeatureUseCase {
  constructor(
    private readonly service: FetchFeatureContract,
    private readonly dispatcher: DomainEventDispatcher<FeatureEventType>,
  ) {
  }

  async execute(featureId: FeatureId): Promise<Feature | null> {
    const feature = await this.service.fetchFeature(featureId);
    feature?.dispatchEvents(this.dispatcher);
    return feature;
  }
}
