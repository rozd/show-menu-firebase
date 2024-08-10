import {
  FirestoreRepositoryBase
} from "../../../../../core/firestore/firestore.repository.base";
import {Plan} from "../../../domain/entity/plan.entity";
import {PlanModel} from "../../model/plan.model";
import {PlanRepository} from "../plan.repository";

export class FirestorePlanRepository
  extends FirestoreRepositoryBase<Plan, PlanModel>
  implements PlanRepository
{

  get collection(): string {
    return "/plans";
  }

}
