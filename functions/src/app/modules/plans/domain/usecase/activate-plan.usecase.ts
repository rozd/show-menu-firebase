import {
  FetchPlanContract,
  UpdatePlanContract
} from "../repository/plans.contracts";
import {PlanEventType} from "../event/plan.event-type";
import {PlanId} from "../entity/plan.entity";
import {NotFoundException} from "../../../../../lib/exceptions";
import {
  DomainEventRegistry
} from "../../../../../lib/ddd/events/domain-event-registry";

export class ActivatePlanUseCase {

  constructor(
    private readonly service: FetchPlanContract & UpdatePlanContract,
    private readonly registry: DomainEventRegistry<PlanEventType>,
  ) {}

  async execute(id: PlanId): Promise<void> {
    const plan = await this.service.fetchPlan(id);
    if (plan == null) {
      throw new NotFoundException("Plan not found");
    }
    plan.activate();
    await this.service.updatePlan(plan);
    this.registry.registerEvents(plan.retrieveEvents());
  }
}
