import {Plan, PlanId} from "../../domain/entity/plan.entity";
import {
  CreatePlanContract,
  DeletePlanContract,
  FetchPlanContract,
  FetchPlansContract,
  FindPlanBySKUContract,
  UpdatePlanContract
} from "../../domain/repository/plans.contracts";
import {PlanRepository} from "../../infrastructure/repository/plan.repository";

export class PlanService implements
  CreatePlanContract,
  UpdatePlanContract,
  DeletePlanContract,
  FetchPlanContract,
  FetchPlansContract,
  FindPlanBySKUContract
{
  constructor(
    private readonly repository: PlanRepository,
    private readonly transaction: any,
  ) {
  }

  createPlan(plan: Plan): Promise<void> {
    return this.repository.insert(plan, null, this.transaction);
  }

  updatePlan(plan: Plan): Promise<void> {
    return this.repository.update(plan, null, this.transaction);
  }

  deletePlan(plan: Plan): Promise<void> {
    return this.repository.delete(plan, null, this.transaction);
  }

  fetchPlan(id: PlanId): Promise<Plan | null> {
    return this.repository.fetch(id, null, this.transaction);
  }

  fetchPlans(): Promise<Plan[]> {
    return this.repository.fetchAll(null);
  }

  async findBySKU(SKU: string): Promise<Plan | null> {
    let plans = await this.repository.findByField("SKU", "==", SKU, null);
    return plans[0] ?? null;
  }

}
