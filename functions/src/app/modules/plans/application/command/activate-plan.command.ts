import {PlanId} from "../../domain/entity/plan.entity";
import {Command} from "../../../../../lib/ddd/commands/command.base";
import {error, log} from "firebase-functions/logger";
import {ActivatePlanUseCase} from "../../domain/usecase/activate-plan.usecase";
import {
  DomainEventRegistry
} from "../../../../../lib/ddd/events/domain-event-registry";

export class ActivatePlanCommand extends Command {

  constructor(
    private readonly useCaseFactory: (transaction: any, registry: DomainEventRegistry<any>) => ActivatePlanUseCase
  ) {
    super();
  }

  async execute(id: PlanId): Promise<void> {
    log("Activating Subscription Plan");
    try {
      await this.unitOfWork.perform(async (transaction: any, registry: DomainEventRegistry<any>) => {
        const useCase = this.useCaseFactory(transaction, registry);
        return await useCase.execute(id);
      });
      log("Subscription Plan activated");
    } catch (e) {
      error(`Error activating Subscription Plan: ${e}`, this.metadata);
      throw e;
    }
  }
}
