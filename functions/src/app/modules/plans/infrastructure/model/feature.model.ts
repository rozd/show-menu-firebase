import {ModelBase} from "../../../../../lib/ddd/model/model.base";
import {FeatureCategory} from "../../domain/vo/feature-category.enum";
import {LocalizedString} from "../../../shared/vo/localized-string.vo";
import {ObjectLiteral} from "../../../../../lib/types/object-literal.type";

export interface FeatureModel extends ModelBase, ObjectLiteral {
  category: FeatureCategory;
  name: LocalizedString;
  description: LocalizedString | null;
}
