import {CreatePlanProps} from "../entity/plan.props";
import {Plan} from "../entity/plan.entity";
import {
  CreatePlanContract,
  FindPlanBySKUContract
} from "../repository/plans.contracts";
import {
  DomainEventRegistry
} from "../../../../../lib/ddd/events/domain-event-registry";

export class CreatePlanUseCase {
  constructor(
    private readonly service: CreatePlanContract & FindPlanBySKUContract,
    private readonly registry: DomainEventRegistry<any>,
  ) {}

  async execute(props: CreatePlanProps): Promise<Plan> {
    const skuAlreadyTaken = await this.service.findBySKU(props.SKU)
      .then(plan => !!plan);
    if (skuAlreadyTaken) {
      throw new Error(`Plan with SKU ${props.SKU} already exists`);
    }
    const plan = Plan.create(props);
    await this.service.createPlan(plan);
    this.registry.registerEvents(plan.retrieveEvents());
    return plan;
  }

}
