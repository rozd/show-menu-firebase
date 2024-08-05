import {FetchPlanContract} from "../repository/plans.contracts";
import {Plan, PlanId} from "../entity/plan.entity";
import {PlanEventType} from "../event/plan.event-type";
import {
  DomainEventDispatcher
} from "../../../../../lib/ddd/events/domain-event-dispatcher.contract";

export class FetchPlanUseCase {
  constructor(
    private readonly service: FetchPlanContract,
    private readonly dispatcher: DomainEventDispatcher<PlanEventType>,
  ) {
  }

  async execute(planId: PlanId): Promise<Plan | null> {
    const plan = await this.service.fetchPlan(planId);
    plan?.dispatchEvents(this.dispatcher);
    return plan;
  }
}
