import {UpdatePlanUseCase} from "../../domain/usecase/update-plan.usecase";
import {error, log} from "firebase-functions/logger";
import {PlanId} from "../../domain/entity/plan.entity";
import {UpdatePlanProps} from "../../domain/entity/plan.props";
import {Command} from "../../../../../lib/ddd/commands/command.base";
import {
  toInternalServerErrorExceptionIfUnknown
} from "../../../../core/exceptions/exceptions";

export class UpdatePlanCommand extends Command {

  constructor(
    private readonly useCaseFactory: (transaction: any, registry: any) => UpdatePlanUseCase,
  ) {
    super();
  }

  async execute(planId: PlanId, props: UpdatePlanProps): Promise<any> {
    log("Updating Subscription Plan");
    try {
      const plan = await this.unitOfWork.perform(async (transaction, registry) => {
        const useCase = this.useCaseFactory(transaction, registry);
        return await useCase.execute(planId, props);
      });
      log("Subscription Plan updated");
      return plan;
    } catch (e) {
      error(`Error updating Subscription Plan: ${e}`, this.metadata);
      throw toInternalServerErrorExceptionIfUnknown(e, this.metadata);
    }
  }

}
