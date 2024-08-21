import {FetchPlanContract} from "../repository/plans.contracts";
import {Plan, PlanId} from "../entity/plan.entity";
import {PlanEventType} from "../event/plan.event-type";
import {
  DomainEventDispatcher
} from "../../../../../lib/ddd/events/domain-event-dispatcher.contract";
import {NotFoundException} from "../../../../../lib/exceptions";

export class FetchPlanUseCase {
  constructor(
    private readonly service: FetchPlanContract,
    private readonly dispatcher: DomainEventDispatcher<PlanEventType>,
  ) {
  }

  async execute(planId: PlanId): Promise<Plan> {
    const plan = await this.service.fetchPlan(planId);
    if (plan == null) {
      throw new NotFoundException("Plan not found");
    }
    await plan.dispatchEvents(this.dispatcher);
    return plan;
  }
}
