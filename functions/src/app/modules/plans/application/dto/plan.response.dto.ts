import {ResponseBase} from "../../../../../lib/api/response.base";
import {LocalizedString} from "../../../shared/vo/localized-string.vo";
import {PlanPriceProps} from "../../domain/vo/plan-price.vo";
import {PlanFeatureProps} from "../../domain/vo/plan-feature.vo";

export class PlanResponse extends ResponseBase {
  SKU: string | undefined;
  name: LocalizedString | undefined;
  description: LocalizedString | undefined;
  isActive: boolean | undefined;
  prices: PlanPriceProps[] | undefined;
  features: PlanFeatureProps[] | undefined;
}
