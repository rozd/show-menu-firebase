import {Feature, FeatureId} from "../../domain/entity/feature.entity";
import {FetchFeatureUseCase} from "../../domain/usecase/fetch-feature.usecase";
import {error, log} from "firebase-functions/logger";
import {
  InternalServerErrorException,
  NotFoundException
} from "../../../../../lib/exceptions";
import {Command} from "../../../../../lib/ddd/commands/command.base";

export class FetchFeatureCommand extends Command {
  constructor(
    private readonly useCase: FetchFeatureUseCase
  ) {
    super();
  }

  async execute(featureId: FeatureId): Promise<Feature> {
    log("Fetching Subscription Feature");

    let feature: Feature | null = null;
    try {
      feature = await this.useCase.execute(featureId);
    } catch (e) {
      error(`Error fetching Subscription Feature: ${e}`, this.metadata);
      throw new InternalServerErrorException({
        cause: e as Error,
        metadata: this.metadata,
      });
    }

    if (feature == null) {
      throw new NotFoundException({
        message: "Feature not found",
        metadata: this.metadata,
      });
    }

    return feature;
  }
}
