import {LocalizedString} from "../../../shared/vo/localized-string.vo";
import {FeatureCategory} from "../../domain/vo/feature-category.enum";

export interface CreateFeatureRequest {
  readonly category: FeatureCategory;
  readonly name: LocalizedString;
  readonly description: LocalizedString | null;
}
