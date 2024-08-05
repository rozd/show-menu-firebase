import {Plan, PlanId} from "../../domain/entity/plan.entity";
import {
  CreatePlanContract,
  DeletePlanContract,
  FetchPlanContract,
  FetchPlansContract,
  UpdatePlanContract
} from "../../domain/repository/plans.contracts";
import {PlanRepository} from "../../infrastructure/repository/PlanRepository";

export class PlanService implements
  CreatePlanContract,
  UpdatePlanContract,
  DeletePlanContract,
  FetchPlanContract,
  FetchPlansContract {
  constructor(
    private readonly repository: PlanRepository,
  ) {
  }

  createPlan(plan: Plan): Promise<void> {
    return this.repository.insert(plan);
  }

  updatePlan(plan: Plan): Promise<void> {
    return this.repository.update(plan);
  }

  deletePlan(plan: Plan): Promise<boolean> {
    return this.repository.delete(plan);
  }

  fetchPlans(): Promise<Plan[]> {
    return this.repository.fetchAll();
  }

  fetchPlan(id: PlanId): Promise<Plan | null> {
    return this.repository.fetch(id);
  }

}
