import {CreatePlanProps} from "../entity/plan.props";
import {Plan} from "../entity/plan.entity";
import {
  DomainEventDispatcher
} from "../../../../../lib/ddd/events/domain-event-dispatcher.contract";
import {CreatePlanContract} from "../repository/plans.contracts";
import {PlanEventType} from "../event/plan.event-type";

export class CreatePlanUseCase {
  constructor(
    private readonly service: CreatePlanContract,
    private readonly dispatcher: DomainEventDispatcher<PlanEventType>
  ) {}

  async execute(props: CreatePlanProps): Promise<Plan> {
    const plan = Plan.create(props);
    await this.service.createPlan(plan);
    await plan.dispatchEvents(this.dispatcher);
    return plan;
  }

}
