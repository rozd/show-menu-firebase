import {CreatePlanProps} from "../entity/plan.props";
import {Plan} from "../entity/plan.entity";
import {
  DomainEventDispatcher
} from "../../../../../lib/ddd/events/domain-event-dispatcher.contract";
import {
  CreatePlanContract,
  FindPlanBySKUContract
} from "../repository/plans.contracts";
import {PlanEventType} from "../event/plan.event-type";

export class CreatePlanUseCase {
  constructor(
    private readonly service: CreatePlanContract & FindPlanBySKUContract,
    private readonly dispatcher: DomainEventDispatcher<PlanEventType>
  ) {}

  async execute(props: CreatePlanProps): Promise<Plan> {
    const skuAlreadyTaken = await this.service.findBySKU(props.SKU)
      .then(plan => !!plan);
    if (skuAlreadyTaken) {
      throw new Error(`Plan with SKU ${props.SKU} already exists`);
    }
    const plan = Plan.create(props);
    await this.service.createPlan(plan);
    await plan.dispatchEvents(this.dispatcher);
    return plan;
  }

}
