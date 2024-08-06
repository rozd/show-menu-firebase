import {NotFoundException} from "../../../../../lib/exceptions";
import {
  FetchFeatureContract,
  UpdateFeatureContract
} from "../repository/feature.contracts";
import {Feature, FeatureId} from "../entity/feature.entity";
import {UpdateFeatureProps} from "../entity/feature.props";
import {
  DomainEventDispatcher
} from "../../../../../lib/ddd/events/domain-event-dispatcher.contract";
import {FeatureEventType} from "../event/feature.event-type";

export class UpdateFeatureUseCase {
  constructor(
    private readonly service: FetchFeatureContract & UpdateFeatureContract,
    private readonly dispatcher: DomainEventDispatcher<FeatureEventType>
  ) {}

  async execute(featureId: FeatureId, props: UpdateFeatureProps): Promise<Feature> {
    const feature = await this.service.fetchFeature(featureId);
    if (!feature) {
      throw new NotFoundException({
        message: "Feature not found",
      });
    }
    feature.update(props);
    await this.service.updateFeature(feature);
    await feature.dispatchEvents(this.dispatcher);
    return feature;
  }
}
