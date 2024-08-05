import {Plan, PlanId} from "../../domain/entity/plan.entity";
import {FetchPlanUseCase} from "../../domain/usecase/fetch-plan.usecase";
import {error, log} from "firebase-functions/logger";
import {
  InternalServerErrorException,
  NotFoundException
} from "../../../../../lib/exceptions";
import {Command} from "../../../../../lib/ddd/commands/command.base";

export class FetchPlanCommand extends Command {
  constructor(
    private readonly useCase: FetchPlanUseCase
  ) {
    super();
  }

  async execute(planId: PlanId): Promise<Plan> {
    log("Fetching Subscription Plan");

    let plan: Plan | null = null;
    try {
      plan = await this.useCase.execute(planId);
    } catch (e) {
      error(`Error fetching Subscription Plan: ${e}`, this.metadata);
      throw new InternalServerErrorException({
        cause: e as Error,
        metadata: this.metadata,
      });
    }

    if (plan == null) {
      throw new NotFoundException({
        message: "Plan not found",
        metadata: this.metadata,
      });
    }

    return plan;
  }
}
