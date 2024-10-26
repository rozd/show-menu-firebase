import {
  Plan,
  PlanId
} from "../../../src/app/modules/plans/domain/entity/plan.entity";
import {
  PlanPrice
} from "../../../src/app/modules/plans/domain/vo/plan-price.vo";
import {
  PlanFeature
} from "../../../src/app/modules/plans/domain/vo/plan-feature.vo";
import {
  FeatureQuota
} from "../../../src/app/modules/plans/domain/vo/feature-quota.vo";

export const aSilverMonthPlan = new Plan({
  id: new PlanId("aSilverPlan"),
  props: {
    name: {
      "en" : "Silver",
    },
    prices: [
      new PlanPrice({
        price: {
          currency: {
            name: "USD",
            symbol: "$",
            base: 100,
            digits: 2
          },
          amount: 100
        },
        duration: "monthly"
      }),
    ],
    features: [
      new PlanFeature({
        featureId: "feature1",
        quota: new FeatureQuota({
          limit: 100,
          unit: "count",
        }),
      })
    ],
    isActive: true,
    SKU: "SILVER-001",
    description: {
      "en": "Silver Plan",
    },
  },
});
