import {
  FetchPlanContract,
  UpdatePlanContract
} from "../repository/plans.contracts";
import {Plan, PlanId} from "../entity/plan.entity";
import {NotFoundException} from "../../../../../lib/exceptions";
import {PlanFeature} from "../vo/plan-feature.vo";
import {
  DomainEventRegistry
} from "../../../../../lib/ddd/events/domain-event-registry";

export class AddPlanFeatureUseCase {

  constructor(
    private readonly service: FetchPlanContract & UpdatePlanContract,
    private readonly registry: DomainEventRegistry<any>
  ) {
  }

  async execute(planId: PlanId, feature: PlanFeature): Promise<Plan> {
    const plan = await this.service.fetchPlan(planId);
    if (!plan) {
      throw new NotFoundException(`Plan with id ${planId.value} not found`);
    }
    plan.addFeature(feature);
    await this.service.updatePlan(plan);
    this.registry.registerEvents(plan.retrieveEvents());
    return plan;
  }
}
