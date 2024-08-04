import {LocalizedString} from "../../../shared/vo/localized-string.vo";
import {FeatureCategory} from "../vo/feature-category.enum";

export interface FeatureProps {
  name: LocalizedString;
  category: FeatureCategory;
  description: LocalizedString | null;
}

export type CreateFeatureProps = FeatureProps;

export type UpdateFeatureProps = Partial<FeatureProps>;
