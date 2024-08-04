import {CreatePlanUseCase} from "../../domain/usecase/create.plan.usecase";
import {Plan} from "../../domain/entity/plan.entity";
import {CreatePlanProps} from "../../domain/entity/plan.props";
import {Command} from "../../../../../lib/ddd/commands/command.base";

export class CreatePlanCommand extends Command {
  static new(useCase: CreatePlanUseCase): CreatePlanCommand {
    return new CreatePlanCommand(useCase);
  }

  constructor(
    private readonly useCase: CreatePlanUseCase
  ) {
    super();
  }

  async execute(params: CreatePlanProps): Promise<Plan> {
    return this.useCase.execute(params);
  }
}

