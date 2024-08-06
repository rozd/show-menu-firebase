import {
  FetchPlanContract,
  UpdatePlanContract
} from "../repository/plans.contracts";
import {PlanEventType} from "../event/plan.event-type";
import {
  DomainEventDispatcher
} from "../../../../../lib/ddd/events/domain-event-dispatcher.contract";
import {PlanId} from "../entity/plan.entity";
import {NotFoundException} from "../../../../../lib/exceptions";

export class ActivatePlanUseCase {

  constructor(
    private readonly service: FetchPlanContract & UpdatePlanContract,
    private readonly dispatcher: DomainEventDispatcher<PlanEventType>
  ) {}

  async execute(id: PlanId): Promise<void> {
    const plan = await this.service.fetchPlan(id);
    if (plan == null) {
      throw new NotFoundException({
        message: "Plan not found",
      });
    }
    plan.activate();
    await this.service.updatePlan(plan);
    await plan.dispatchEvents(this.dispatcher);
  }
}
