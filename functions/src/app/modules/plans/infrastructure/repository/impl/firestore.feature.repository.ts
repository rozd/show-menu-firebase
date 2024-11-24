import {
  FirestoreRepositoryBase
} from "../../../../../core/firestore/firestore.repository.base";
import {Feature} from "../../../domain/entity/feature.entity";
import {FeatureModel} from "../../model/feature.model";
import {FeatureRepository} from "../feature.repository";

export class FirestoreFeatureRepository
  extends FirestoreRepositoryBase<Feature, FeatureModel, null>
  implements FeatureRepository
{

  collection(_: any): string {
    return "/features";
  }

}
