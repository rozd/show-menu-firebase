import {
  FetchPlanContract,
  UpdatePlanContract
} from "../repository/plans.contracts";
import {
  DomainEventDispatcher
} from "../../../../../lib/ddd/events/domain-event-dispatcher.contract";
import {PlanEventType} from "../event/plan.event-type";
import {Plan, PlanId} from "../entity/plan.entity";
import {NotFoundException} from "../../../../../lib/exceptions";
import {FeatureId} from "../entity/feature.entity";

export class RemovePlanFeatureUseCase {

  constructor(
    private readonly service: FetchPlanContract & UpdatePlanContract,
    private readonly dispatcher: DomainEventDispatcher<PlanEventType>,
  ) {
  }

  async execute(planId: PlanId, featureId: FeatureId): Promise<Plan> {
    const plan = await this.service.fetchPlan(planId);
    if (!plan) {
      throw new NotFoundException({
        message: `Plan with id ${planId.value} not found`,
      });
    }
    plan.removeFeature(featureId);
    await this.service.updatePlan(plan);
    await plan.dispatchEvents(this.dispatcher);
    return plan;
  }
}
