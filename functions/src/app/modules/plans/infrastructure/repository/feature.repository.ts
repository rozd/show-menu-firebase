import {
  RepositoryBase
} from "../../../../../lib/ddd/repository/repository.base";
import {Feature} from "../../domain/entity/feature.entity";

export type FeatureRepository = RepositoryBase<Feature, null>;
