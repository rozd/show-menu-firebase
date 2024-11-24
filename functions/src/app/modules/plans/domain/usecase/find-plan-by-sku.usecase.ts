import {FindPlanBySKUContract} from "../repository/plans.contracts";
import {Plan} from "../entity/plan.entity";

export class FindPlanBySKUUseCase {
  constructor(
    private readonly service: FindPlanBySKUContract,
  ) {
  }

  async execute(sku: string): Promise<Plan | null> {
    return await this.service.findBySKU(sku);
  }
}
