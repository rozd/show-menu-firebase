import {Plan, PlanId} from "../entity/plan.entity";
import {
  FetchPlanContract,
  UpdatePlanContract
} from "../repository/plans.contracts";
import {UpdatePlanProps} from "../entity/plan.props";
import {NotFoundException} from "../../../../../lib/exceptions";
import {
  DomainEventDispatcher
} from "../../../../../lib/ddd/events/domain-event-dispatcher.contract";
import {PlanEventType} from "../event/plan.event-type";

export class UpdatePlanUseCase {

  constructor(
    private readonly service: FetchPlanContract & UpdatePlanContract,
    private readonly dispatcher: DomainEventDispatcher<PlanEventType>,
  ) {
  }

  async execute(planId: PlanId, props: UpdatePlanProps): Promise<Plan> {
    const plan = await this.service.fetchPlan(planId);
    if (!plan) {
      throw new NotFoundException({
        message: `Plan with id ${planId.value} not found`,
      });
    }
    plan.update(props);
    await this.service.updatePlan(plan);
    await plan.dispatchEvents(this.dispatcher);
    return plan;
  }
}
