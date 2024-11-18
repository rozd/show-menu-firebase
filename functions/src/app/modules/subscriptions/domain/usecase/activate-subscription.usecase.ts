import {FetchOrderContract} from "../../../purchases/domain/repository/order.contracts";
import {SaveSubscriptionContract} from "../repository/subscription.contracts";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {OrderId} from "../../../purchases/domain/entity/order.entity";
import {Subscription} from "../entity/subscription.entity";
import {
  FetchPlanContract
} from "../../../plans/domain/repository/plans.contracts";
import {
  ConflictException,
  NotFoundException
} from "../../../../../lib/exceptions";
import {OrderStatus} from "../../../purchases/domain/vo/order-status.enum";
import {PlanOrderProduct} from "../../../purchases/domain/vo/plan-order-product.vo";
import {addDuration} from "../vo/subscription-duration.enum";
import {
  DomainEventRegistry
} from "../../../../../lib/ddd/events/domain-event-registry";

export class ActivateSubscriptionUseCase {
  constructor(
    private readonly orders: FetchOrderContract,
    private readonly subscriptions: SaveSubscriptionContract,
    private readonly plans: FetchPlanContract,
    private readonly registry: DomainEventRegistry<any>
  ) {}

  async execute(
    accountId: AccountId,
    orderId: OrderId,
  ): Promise<void> {
    const order = await this.orders.fetchOrder(accountId, orderId);
    if (!order) {
      throw new NotFoundException("Order not found");
    }
    if (order.status !== OrderStatus.completed) {
      throw new ConflictException("Order is not completed");
    }

    const product = order.products[0] as PlanOrderProduct;
    if (!product) {
      throw new NotFoundException("Product not found");
    }

    const plan = await this.plans.fetchPlan(product.productId);
    if (!plan) {
      throw new NotFoundException("Plan not found");
    }

    const now = new Date();

    const subscription = Subscription.create({
      accountId: accountId,
      orderId: orderId,
      planId: plan.id,
      startedAt: now,
      expiresAt: addDuration(now, product.duration),
    });

    await this.subscriptions.saveSubscription(subscription);
    this.registry.registerEvents(subscription.retrieveEvents());
  }
}
