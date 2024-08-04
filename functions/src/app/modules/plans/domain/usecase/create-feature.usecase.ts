import {CreateFeatureProps} from "../entity/feature.props";
import {Feature} from "../entity/feature.entity";
import {CreateFeatureContract} from "../repository/feature.contracts";
import {
  DomainEventDispatcher
} from "../../../../../lib/ddd/events/domain-event-dispatcher.contract";
import {FeatureEventType} from "../event/feature.event-type";

export class CreateFeatureUseCase {
  constructor(
    private readonly service: CreateFeatureContract,
    private readonly dispatcher: DomainEventDispatcher<FeatureEventType>
  ) {
  }

  async execute(props: CreateFeatureProps): Promise<Feature> {
    const feature: Feature = Feature.create(props);
    await this.service.createFeature(feature);
    await feature.dispatchEvents(this.dispatcher);
    return feature;
  }

}
