import {CreatePlanProps} from "../entity/plan.props";
import {Plan, PlanId} from "../entity/plan.entity";
import {
  DomainEventDispatcher
} from "../../../../../lib/ddd/events/domain-event-dispatcher.contract";
import {CreatePlanContract} from "../repository/plans.contracts";
import {debug, error, log} from "firebase-functions/logger";
import {PlanEventType} from "../event/plan.event-type";

export class CreatePlanUseCase {
  constructor(
    private readonly service: CreatePlanContract,
    private readonly dispatcher: DomainEventDispatcher<PlanEventType>
  ) {
  }

  async execute(props: CreatePlanProps): Promise<Plan> {
    log("Creating Subscription Plan");
    debug(`Creating plan with params: ${JSON.stringify(props)}`);

    const plan = Plan.create(
      PlanId.create(),
      {...props},
      props.features,
      props.prices,
    );

    try {
      await this.service.createPlan(plan);
      await plan.dispatchEvents(this.dispatcher);
      log("Plan created successfully");
      return plan;
    } catch (e) {
      error(`Error creating plan: ${e}`);
      throw e;
    }
  }

}
