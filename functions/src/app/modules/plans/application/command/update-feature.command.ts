import {Command} from "../../../../../lib/ddd/commands/command.base";
import {Feature, FeatureId} from "../../domain/entity/feature.entity";
import {UpdateFeatureProps} from "../../domain/entity/feature.props";
import {
  UpdateFeatureUseCase
} from "../../domain/usecase/update-feature.usecase";
import {log} from "firebase-functions/logger";

export class UpdateFeatureCommand extends Command {

  constructor(
    private readonly useCaseFactory: (transaction: any, registry: any) => UpdateFeatureUseCase
  ) {
    super();
  }

  async execute(featureId: FeatureId, params: UpdateFeatureProps): Promise<Feature> {
    log("Updating Subscription Feature");
    try {
      const feature = await this.unitOfWork.perform(async (transaction, registry) => {
        const useCase = this.useCaseFactory(transaction, registry);
        return await useCase.execute(featureId, params);
      });
      log("Subscription Feature updated");
      return feature;
    } catch (e) {
      log("Error updating Subscription Feature", e);
      throw e;
    }
  }

}
