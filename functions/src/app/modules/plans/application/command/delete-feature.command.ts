import {Feature} from "../../domain/entity/feature.entity";
import {DeleteFeatureUseCase} from "../../domain/usecase/delete-feature.usecase";
import {error, log} from "firebase-functions/logger";
import {
  InternalServerErrorException,
  NotFoundException
} from "../../../../../lib/exceptions";
import {Command} from "../../../../../lib/ddd/commands/command.base";

export class DeleteFeatureCommand extends Command {
  constructor(
    private readonly useCase: DeleteFeatureUseCase
  ) {
    super();
  }

  async execute(feature: Feature): Promise<boolean> {
    log("Deleteing Subscription Feature");

    if (!feature) {
      throw new Error("Feature is required");
    }

    let success: boolean = true;
    try {
      success = await this.useCase.execute(feature);
    } catch (e) {
      error(`Error deleting Subscription Feature: ${e}`, this.metadata);
      throw new InternalServerErrorException({
        cause: e as Error,
        metadata: this.metadata,
      });
    }

    if (success == null) {
      throw new NotFoundException({
        message: "Feature not found",
        metadata: this.metadata,
      });
    }
    return success;
  }
}
