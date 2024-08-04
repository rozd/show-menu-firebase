import {Command} from "../../../../../lib/ddd/commands/command.base";
import {Feature} from "../../domain/entity/feature.entity";
import {CreateFeatureProps} from "../../domain/entity/feature.props";
import {
  CreateFeatureUseCase
} from "../../domain/usecase/create-feature.usecase";
import {error, log} from "firebase-functions/logger";

export class CreateFeatureCommand extends Command {

  constructor(
    private readonly useCase: CreateFeatureUseCase
  ) {
    super();
  }

  async execute(params: CreateFeatureProps): Promise<Feature> {
    log("Creating Subscription Feature");
    try {
      const feature = await this.useCase.execute(params);
      log("Subscription Feature created");
      return feature;
    } catch (e) {
      error(`Error creating Subscription Feature: ${e}`, this.metadata);
      throw e;
    }
  }

}
