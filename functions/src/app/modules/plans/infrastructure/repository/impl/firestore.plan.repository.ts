import {
  FirestoreRepositoryBase
} from "../../../../../core/firestore/firestore.repository.base";
import {Plan} from "../../../domain/entity/plan.entity";
import {PlanModel} from "../../model/plan.model";
import {PlanRepository} from "../plan.repository";

export class FirestorePlanRepository
  extends FirestoreRepositoryBase<Plan, PlanModel, null>
  implements PlanRepository
{
  constructor(mapper: any) {
    super(mapper);
  }

  collection(_: any): string {
    return "/plans";
  }

}
