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
    return this.repository.insert(feature);
  }

  updateFeature(feature: Feature): Promise<void> {
    return this.repository.update(feature);
  }

  deleteFeature(feature: Feature): Promise<boolean> {
    return this.repository.delete(feature);
  }

  fetchFeature(id: FeatureId): Promise<Feature | null> {
    return this.repository.fetch(id);
  }

  fetchFeatures(): Promise<Feature[]> {
    return this.repository.fetchAll();
  }
}
