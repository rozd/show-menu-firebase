import {
  FetchOrderContract
} from "../../../purchases/domain/repository/order.contracts";
import {
  FindSubscriptionByOrderIdContract,
  SaveSubscriptionContract
} from "../repository/subscription.contracts";
import {Subscription} from "../entity/subscription.entity";
import {
  FetchPlanContract
} from "../../../plans/domain/repository/plans.contracts";
import {NotFoundException} from "../../../../../lib/exceptions";
import {
  PlanOrderProduct
} from "../../../purchases/domain/vo/plan-order-product.vo";
import {addDuration} from "../vo/subscription-duration.enum";
import {
  DomainEventRegistry
} from "../../../../../lib/ddd/events/domain-event-registry";
import {InvoiceId} from "../../../purchases/domain/entity/invoice.entity";
import {
  FetchInvoiceContract
} from "../../../purchases/domain/repository/invoice.contracts";

export class ActivateSubscriptionUseCase {
  constructor(
    private readonly invoices: FetchInvoiceContract,
    private readonly orders: FetchOrderContract,
    private readonly subscriptions: FindSubscriptionByOrderIdContract & SaveSubscriptionContract,
    private readonly plans: FetchPlanContract,
    private readonly registry: DomainEventRegistry<any>
  ) {}

  async execute(invoiceId: InvoiceId): Promise<void> {
    const invoice = await this.invoices.fetchInvoice(invoiceId);
    if (!invoice) {
      throw new NotFoundException("Invoice not found");
    }

    const order = await this.orders.fetchOrder(invoice.accountId, invoice.orderId);
    if (!order) {
      throw new NotFoundException("Order not found");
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

    const subscription = await this.subscriptions.findSubscriptionByOrderId(
      invoice.accountId,
      invoice.orderId,
    ) ?? Subscription.create({
      accountId: invoice.accountId,
      orderId: invoice.orderId,
      planId: plan.id,
      startedAt: now,
      expiresAt: addDuration(now, product.duration),
    })

    subscription.activate(product.duration);

    await this.subscriptions.saveSubscription(subscription);
    this.registry.registerEvents(subscription.retrieveEvents());
  }
}
