import {CreatePlanUseCase} from "../../domain/usecase/create-plan.usecase";
import {Plan} from "../../domain/entity/plan.entity";
import {CreatePlanProps} from "../../domain/entity/plan.props";
import {Command} from "../../../../../lib/ddd/commands/command.base";
import {error, log} from "firebase-functions/logger";
import {
  toInternalServerErrorExceptionIfUnknown
} from "../../../../core/exceptions/exceptions";

export class CreatePlanCommand extends Command {

  constructor(
    private readonly useCaseFactory: (transaction: any, registry: any) => CreatePlanUseCase
  ) {
    super();
  }

  async execute(params: CreatePlanProps): Promise<Plan> {
    log("Creating Subscription Plan");
    try {
      const plan = this.unitOfWork.perform(async (transaction, registry) => {
        const useCase = this.useCaseFactory(transaction, registry);
        return await useCase.execute(params);
      });
      log("Subscription Plan created");
      return plan;
    } catch (e) {
      error(`Error creating Subscription Plan: ${e}`, this.metadata);
      throw toInternalServerErrorExceptionIfUnknown(e, this.metadata);
    }
  }
}

