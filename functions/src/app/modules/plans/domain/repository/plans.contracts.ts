import {Plan, PlanId} from "../entity/plan.entity";

export interface CreatePlanContract {
  createPlan(plan: Plan): Promise<void>;
}

export interface UpdatePlanContract {
  updatePlan(plan: Plan): Promise<void>;
}

export interface DeletePlanContract {
  deletePlan(plan: Plan): Promise<boolean>;
}

export interface FetchPlanContract {
  fetchPlan(id: PlanId): Promise<Plan | null>;
}

export interface FetchPlansContract {
  fetchPlans(): Promise<Plan[]>;
}

export interface FindPlanBySKUContract {
  findBySKU(SKU: string): Promise<Plan | null>;
}
