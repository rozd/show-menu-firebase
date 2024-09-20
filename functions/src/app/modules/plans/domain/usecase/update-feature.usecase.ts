import {NotFoundException} from "../../../../../lib/exceptions";
import {
  FetchFeatureContract,
  UpdateFeatureContract
} from "../repository/feature.contracts";
import {Feature, FeatureId} from "../entity/feature.entity";
import {UpdateFeatureProps} from "../entity/feature.props";
import {
  DomainEventRegistry
} from "../../../../../lib/ddd/events/domain-event-registry";

export class UpdateFeatureUseCase {
  constructor(
    private readonly service: FetchFeatureContract & UpdateFeatureContract,
    private readonly registry: DomainEventRegistry<any>
  ) {}

  async execute(featureId: FeatureId, props: UpdateFeatureProps): Promise<Feature> {
    const feature = await this.service.fetchFeature(featureId);
    if (!feature) {
      throw new NotFoundException("Feature not found");
    }
    feature.update(props);
    await this.service.updateFeature(feature);
    this.registry.registerEvents(feature.retrieveEvents());
    return feature;
  }
}
