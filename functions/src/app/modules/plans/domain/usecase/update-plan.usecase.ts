import {Plan, PlanId} from "../entity/plan.entity";
import {
  FetchPlanContract,
  UpdatePlanContract
} from "../repository/plans.contracts";
import {UpdatePlanProps} from "../entity/plan.props";
import {NotFoundException} from "../../../../../lib/exceptions";
import {
  DomainEventRegistry
} from "../../../../../lib/ddd/events/domain-event-registry";

export class UpdatePlanUseCase {

  constructor(
    private readonly service: FetchPlanContract & UpdatePlanContract,
    private readonly registry: DomainEventRegistry<any>
  ) {
  }

  async execute(planId: PlanId, props: UpdatePlanProps): Promise<Plan> {
    const plan = await this.service.fetchPlan(planId);
    if (!plan) {
      throw new NotFoundException(`Plan with id ${planId.value} not found`);
    }
    plan.update(props);
    await this.service.updatePlan(plan);
    this.registry.registerEvents(plan.retrieveEvents());
    return plan;
  }
}
