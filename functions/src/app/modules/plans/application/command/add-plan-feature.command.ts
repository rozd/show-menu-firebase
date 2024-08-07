import {
  AddPlanFeatureUseCase
} from "../../domain/usecase/add-plan-feature.usecase";
import {Command} from "../../../../../lib/ddd/commands/command.base";
import {log} from "firebase-functions/logger";
import {PlanFeature} from "../../domain/vo/plan-feature.vo";
import {Plan, PlanId} from "../../domain/entity/plan.entity";
import {InternalServerErrorException} from "../../../../../lib/exceptions";

export class AddPlanFeatureCommand extends Command {

  constructor(
    private readonly useCase: AddPlanFeatureUseCase,
  ) {
    super();
  }

  async execute(planId: PlanId, feature: PlanFeature): Promise<Plan> {
    log("Adding feature to Subscription Plan");
    try {
      const plan = await this.useCase.execute(planId, feature);
      log("Feature added to Subscription Plan");
      return plan;
    } catch (e) {
      log(`Error adding feature to Subscription Plan: ${e}`, this.metadata);
      throw new InternalServerErrorException({
        cause: e as any,
        metadata: this.metadata,
      });
    }
  }
}
