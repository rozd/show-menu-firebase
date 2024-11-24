import {Plan, PlanId} from "../../domain/entity/plan.entity";
import {FetchPlanUseCase} from "../../domain/usecase/fetch-plan.usecase";
import {error, log} from "firebase-functions/logger";
import {Command} from "../../../../../lib/ddd/commands/command.base";
import {
  toInternalServerErrorExceptionIfUnknown
} from "../../../../core/exceptions/exceptions";

export class FetchPlanCommand extends Command {
  constructor(
    private readonly useCaseFactory: (transaction: any, registry: any) => FetchPlanUseCase
  ) {
    super();
  }

  async execute(planId: PlanId): Promise<Plan> {
    log("Fetching Subscription Plan");

    try {
      return this.unitOfWork.perform(async (transaction, registry) => {
        const useCase = this.useCaseFactory(transaction, registry);
        return await useCase.execute(planId);
      });
    } catch (e) {
      error(`Error fetching Subscription Plan: ${e}`, this.metadata);
      throw toInternalServerErrorExceptionIfUnknown(e, this.metadata);
    }
  }
}
