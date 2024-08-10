import {Feature, FeatureId} from "../entity/feature.entity";

export interface CreateFeatureContract {
  createFeature(feature: Feature): Promise<void>;
}

export interface UpdateFeatureContract {
  updateFeature(feature: Feature): Promise<void>;
}

export interface FetchFeatureContract {
  fetchFeature(id: FeatureId): Promise<Feature | null>;
}
export interface DeleteFeatureContract {
  deleteFeature(feature: Feature): Promise<boolean>;
}

export interface FetchFeaturesContract {
  fetchFeatures(): Promise<Feature[]>;
}
