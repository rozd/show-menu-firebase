import {PlanId} from "../../domain/entity/plan.entity";
import {Command} from "../../../../../lib/ddd/commands/command.base";
import {error, log} from "firebase-functions/logger";
import {
  DeactivatePlanUseCase
} from "../../domain/usecase/deactivate-plan.usecase";

export class DeactivatePlanCommand extends Command {

  constructor(
    private readonly useCaseFactory: (transaction: any) => DeactivatePlanUseCase
  ) {
    super();
  }

  async execute(id: PlanId): Promise<void> {
    log("Deactivating Subscription Plan");
    try {
      await this.unitOfWork.perform(async (transaction) => {
        const useCase = this.useCaseFactory(transaction);
        return await useCase.execute(id);
      });
      log("Subscription Plan deactivated");
    } catch (e) {
      error(`Error deactivating Subscription Plan: ${e}`, this.metadata);
      throw e;
    }
  }
}

