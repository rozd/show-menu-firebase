import {ModelBase} from "../../../../../lib/ddd/model/model.base";
import {ObjectLiteral} from "../../../../../lib/types/object-literal.type";
import {LocalizedString} from "../../../shared/vo/localized-string.vo";
import {PlanPriceProps} from "../../domain/vo/plan-price.vo";
import {PlanFeatureProps} from "../../domain/vo/plan-feature.vo";

export interface PlanModel extends ModelBase, ObjectLiteral {
  SKU: string;
  name: LocalizedString;
  description: LocalizedString;
  isActive: boolean;
  prices: PlanPriceProps[];
  features: PlanFeatureProps[];
}
