import {
  RemovePlanFeatureUseCase
} from "../../domain/usecase/remove-plan-feature.usecase";
import {Command} from "../../../../../lib/ddd/commands/command.base";
import {log} from "firebase-functions/logger";
import {Plan, PlanId} from "../../domain/entity/plan.entity";
import {InternalServerErrorException} from "../../../../../lib/exceptions";
import {FeatureId} from "../../domain/entity/feature.entity";

export class RemovePlanFeatureCommand extends Command {

  constructor(
    private readonly useCase: RemovePlanFeatureUseCase,
  ) {
    super();
  }

  async execute(planId: PlanId, featureId: FeatureId): Promise<Plan> {
    log("Removing feature to Subscription Plan");
    try {
      const plan = await this.useCase.execute(planId, featureId);
      log("Feature removed to Subscription Plan");
      return plan;
    } catch (e) {
      log(`Error removing feature to Subscription Plan: ${e}`, this.metadata);
      throw new InternalServerErrorException({
        cause: e as any,
        metadata: this.metadata,
      });
    }
  }
}
