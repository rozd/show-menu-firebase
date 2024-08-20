import {Feature, FeatureId} from "../../domain/entity/feature.entity";
import {
  CreateFeatureContract,
  FetchFeatureContract, FetchFeaturesContract, UpdateFeatureContract
} from "../../domain/repository/feature.contracts";
import {
  FeatureRepository
} from "../../infrastructure/repository/feature.repository";

export class FeatureService implements CreateFeatureContract,
  UpdateFeatureContract,
  FetchFeatureContract,
  FetchFeaturesContract {
  constructor(
    private readonly repository: FeatureRepository
  ) {
  }

  createFeature(feature: Feature): Promise<void> {
    return this.repository.insert(feature, null);
  }

  updateFeature(feature: Feature): Promise<void> {
    return this.repository.update(feature, null);
  }

  fetchFeature(id: FeatureId): Promise<Feature | null> {
    return this.repository.fetch(id, null);
  }

  fetchFeatures(): Promise<Feature[]> {
    return this.repository.fetchAll(null);
  }
}
