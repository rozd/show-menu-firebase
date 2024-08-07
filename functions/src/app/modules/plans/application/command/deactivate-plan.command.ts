import {PlanId} from "../../domain/entity/plan.entity";
import {Command} from "../../../../../lib/ddd/commands/command.base";
import {error, log} from "firebase-functions/logger";
import {
  DeactivatePlanUseCase
} from "../../domain/usecase/deactivate-plan.usecase";

export class DeactivatePlanCommand extends Command {

  constructor(
    private readonly useCase: DeactivatePlanUseCase
  ) {
    super();
  }

  async execute(id: PlanId): Promise<void> {
    log("Deactivating Subscription Plan");
    try {
      await this.useCase.execute(id);
      log("Subscription Plan deactivated");
    } catch (e) {
      error(`Error deactivating Subscription Plan: ${e}`, this.metadata);
      throw e;
    }
  }
}

