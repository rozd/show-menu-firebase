import {CreateFeatureProps} from "../entity/feature.props";
import {Feature} from "../entity/feature.entity";
import {CreateFeatureContract} from "../repository/feature.contracts";
import {
  DomainEventRegistry
} from "../../../../../lib/ddd/events/domain-event-registry";

export class CreateFeatureUseCase {
  constructor(
    private readonly service: CreateFeatureContract,
    private readonly registry: DomainEventRegistry<any>
  ) {
  }

  async execute(props: CreateFeatureProps): Promise<Feature> {
    const feature: Feature = Feature.create(props);
    await this.service.createFeature(feature);
    this.registry.registerEvents(feature.retrieveEvents());
    return feature;
  }

}
