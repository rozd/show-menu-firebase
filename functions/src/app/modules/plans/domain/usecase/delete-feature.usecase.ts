import {DeleteFeatureContract} from "../repository/feature.contracts";
import {Feature} from "../entity/feature.entity";
import {FeatureEventType} from "../event/feature.event-type";
import {
  DomainEventDispatcher
} from "../../../../../lib/ddd/events/domain-event-dispatcher.contract";

export class DeleteFeatureUseCase {
  constructor(
    private readonly service: DeleteFeatureContract,
    private readonly dispatcher: DomainEventDispatcher<FeatureEventType>,
  ) {
  }

  async execute(feature: Feature): Promise<boolean> {
    if (!feature) {
      throw new Error("Feature is required");
    }
    const feature_res = await this.service.deleteFeature(feature);
    //featureO ? true : false;
    await feature.dispatchEvents(this.dispatcher);
    if (feature_res) {
      return true;
    } else {
      return false;
    }
  }
}
