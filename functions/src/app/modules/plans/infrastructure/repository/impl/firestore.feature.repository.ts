import {
  FirestoreRepositoryBase
} from "../../../../../core/firestore/firestore.repository.base";
import {FeatureMapper} from "../../../application/feature.mapper";
import {Feature} from "../../../domain/entity/feature.entity";
import {FeatureModel} from "../../model/feature.model";
import {FeatureRepository} from "../feature.repository";

export class FirestoreFeatureRepository
  extends FirestoreRepositoryBase<Feature, FeatureModel>
  implements FeatureRepository
{

  constructor(mapper: FeatureMapper) {
    super(mapper);
  }

  get collection(): string {
    return "/features";
  }

}
