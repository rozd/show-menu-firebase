import {PlanId} from "../../domain/entity/plan.entity";
import {Command} from "../../../../../lib/ddd/commands/command.base";
import {error, log} from "firebase-functions/logger";
import {ActivatePlanUseCase} from "../../domain/usecase/activate-plan.usecase";

export class DeactivatePlanCommand extends Command {

  constructor(
    private readonly useCase: ActivatePlanUseCase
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

