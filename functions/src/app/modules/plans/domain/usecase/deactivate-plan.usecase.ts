import {
  FetchPlanContract,
  UpdatePlanContract
} from "../repository/plans.contracts";
import {NotFoundException} from "../../../../../lib/exceptions";
import {PlanId} from "../entity/plan.entity";
import {
  DomainEventRegistry
} from "../../../../../lib/ddd/events/domain-event-registry";

export class DeactivatePlanUseCase {
  constructor(
    private readonly service: FetchPlanContract & UpdatePlanContract,
    private readonly registry: DomainEventRegistry<any>,
  ) {}

  async execute(id: PlanId): Promise<void> {
    const plan = await this.service.fetchPlan(id);
    if (plan == null) {
      throw new NotFoundException("Plan not found");
    }
    plan.deactivate();
    await this.service.updatePlan(plan);
    this.registry.registerEvents(plan.retrieveEvents());
  }
}
