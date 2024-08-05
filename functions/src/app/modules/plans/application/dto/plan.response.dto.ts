import {ResponseBase} from "../../../../../lib/api/response.base";
import {LocalizedString} from "../../../shared/vo/localized-string.vo";
import {PlanPrice} from "../../domain/vo/plan-price.vo";
import {PlanFeature} from "../../domain/vo/plan-feature.vo";

export class PlanResponse extends ResponseBase {
  name: LocalizedString | undefined;
  description: LocalizedString | undefined;
  isActive: boolean | undefined;
  prices: PlanPrice[] | undefined;
  features: PlanFeature[] | undefined;
}
