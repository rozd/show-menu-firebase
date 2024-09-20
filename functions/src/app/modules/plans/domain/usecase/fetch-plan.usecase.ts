import {FetchPlanContract} from "../repository/plans.contracts";
import {Plan, PlanId} from "../entity/plan.entity";
import {NotFoundException} from "../../../../../lib/exceptions";
import {
  DomainEventRegistry
} from "../../../../../lib/ddd/events/domain-event-registry";

export class FetchPlanUseCase {
  constructor(
    private readonly service: FetchPlanContract,
    private readonly registry: DomainEventRegistry<any>,
  ) {
  }

  async execute(planId: PlanId): Promise<Plan> {
    const plan = await this.service.fetchPlan(planId);
    if (plan == null) {
      throw new NotFoundException("Plan not found");
    }
    this.registry.registerEvents(plan.retrieveEvents());
    return plan;
  }
}
