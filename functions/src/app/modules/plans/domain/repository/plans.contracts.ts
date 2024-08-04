import {Plan} from "../entity/plan.entity";

export interface CreatePlanContract {
  createPlan(params: Plan): Promise<void>;
}
