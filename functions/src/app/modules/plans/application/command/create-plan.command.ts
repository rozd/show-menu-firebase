import {CreatePlanUseCase} from "../../domain/usecase/create-plan.usecase";
import {Plan} from "../../domain/entity/plan.entity";
import {CreatePlanProps} from "../../domain/entity/plan.props";
import {Command} from "../../../../../lib/ddd/commands/command.base";
import {error, log} from "firebase-functions/logger";
import {InternalServerErrorException} from "../../../../../lib/exceptions";

export class CreatePlanCommand extends Command {

  constructor(
    private readonly useCase: CreatePlanUseCase
  ) {
    super();
  }

  async execute(params: CreatePlanProps): Promise<Plan> {
    log("Creating Subscription Plan");
    try {
      const plan = await this.useCase.execute(params);
      log("Subscription Plan created");
      return plan;
    } catch (e) {
      error(`Error creating Subscription Plan: ${e}`, this.metadata);
      throw new InternalServerErrorException({
        cause: e as any,
        metadata: this.metadata,
      });
    }
  }
}

