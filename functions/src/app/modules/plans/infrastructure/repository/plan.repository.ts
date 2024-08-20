import {
  RepositoryBase
} from "../../../../../lib/ddd/repository/repository.base";
import {Plan} from "../../domain/entity/plan.entity";

export type PlanRepository = RepositoryBase<Plan, null>;
