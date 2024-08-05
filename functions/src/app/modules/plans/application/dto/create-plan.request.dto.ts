import {LocalizedString} from "../../../shared/vo/localized-string.vo";
import {PlanPrice} from "../../domain/vo/plan-price.vo";
import {PlanFeature} from "../../domain/vo/plan-feature.vo";

export interface CreatePlanRequest {
  readonly name: LocalizedString;
  readonly description: LocalizedString;
  readonly isActive: boolean;
  readonly prices: PlanPrice[];
  readonly features: PlanFeature[];
}
