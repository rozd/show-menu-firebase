import {LocalizedString} from "../../../shared/vo/localized-string.vo";
import {PlanFeature} from "../vo/plan-feature.vo";
import {PlanPrice} from "../vo/plan-price.vo";

export interface PlanProps {
  name: LocalizedString;
  description: LocalizedString;
  isActive: boolean;
  features: PlanFeature[];
  prices: PlanPrice[];
}

export type CreatePlanProps = PlanProps;

export type UpdatePlanProps = Partial<Omit<PlanProps, "features" | "prices" | "isActive">>;
