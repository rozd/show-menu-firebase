import {
  RemovePlanFeatureUseCase
} from "../../domain/usecase/remove-plan-feature.usecase";
import {Command} from "../../../../../lib/ddd/commands/command.base";
import {log} from "firebase-functions/logger";
import {Plan, PlanId} from "../../domain/entity/plan.entity";
import {FeatureId} from "../../domain/entity/feature.entity";
import {
  toInternalServerErrorExceptionIfUnknown
} from "../../../../core/exceptions/exceptions";

export class RemovePlanFeatureCommand extends Command {

  constructor(
    private readonly useCaseFactory: (transaction: any, registry: any) => RemovePlanFeatureUseCase,
  ) {
    super();
  }

  async execute(planId: PlanId, featureId: FeatureId): Promise<Plan> {
    log("Removing feature to Subscription Plan");
    try {
      const plan = await this.unitOfWork.perform(async (transaction, registry) => {
        const useCase = this.useCaseFactory(transaction, registry);
        return await useCase.execute(planId, featureId);
      });
      log("Feature removed to Subscription Plan");
      return plan;
    } catch (e) {
      log(`Error removing feature to Subscription Plan: ${e}`, this.metadata);
      throw toInternalServerErrorExceptionIfUnknown(e, this.metadata);
    }
  }
}
