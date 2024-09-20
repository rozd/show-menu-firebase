import {
  FetchAccountContract
} from "../../../accounts/domain/repository/account.contracts";
import {
  FetchPlanContract
} from "../../../plans/domain/repository/plans.contracts";
import {Order} from "../entity/order.entity";
import {
  FindPendingCheckoutSessionContract,
  SaveCheckoutSessionContract,
  SaveOrderContract
} from "../repository/order.contracts";
import {
  CancelOrderCheckoutContract,
  CheckoutOrderContract
} from "../repository/payment-processing.contracts";
import {PurchaseSubscriptionProps} from "../entity/subscription.props";
import {PlanOrderProduct} from "../vo/plan-order-product.vo";
import {ShipmentInfo} from "../vo/shipment-info.vo";
import {ShippingMethod} from "../vo/shipping-method.enum";
import {CustomerInfo} from "../vo/customer-info.vo";
import {SaveInvoiceContract} from "../repository/invoice.contracts";
import {CheckoutSession} from "../entity/checkout-session.enitity";
import {
  ArgumentInvalidException,
  ConflictException,
  NotFoundException
} from "../../../../../lib/exceptions";
import {
  DomainEventRegistry
} from "../../../../../lib/ddd/events/domain-event-registry";

export class PurchaseSubscriptionUseCase {
  constructor(
    private readonly accounts: FetchAccountContract,
    private readonly products: FetchPlanContract,
    private readonly orders: SaveOrderContract,
    private readonly sessions: FindPendingCheckoutSessionContract & SaveCheckoutSessionContract,
    private readonly invoices: SaveInvoiceContract,
    private readonly payments: CheckoutOrderContract & CancelOrderCheckoutContract,
    private readonly registry: DomainEventRegistry<any>
  ) {
  }

  async execute(props: PurchaseSubscriptionProps): Promise<string> {
    const account = await this.accounts.fetch(props.accountId);
    if (!account) {
      throw new NotFoundException("Account not found");
    }

    const plan = await this.products.fetchPlan(props.productId);
    if (!plan) {
      throw new NotFoundException("Product not found");
    }
    if (!plan.isActive) {
      throw new ArgumentInvalidException("Product is not active");
    }
    if (!plan.isValidPrice(props.price)) {
      throw new Error("Invalid price");
    }

    const pendingSessions = await this.sessions.findPendingCheckoutSession(props.accountId);
    if (pendingSessions.length > 0) {
      throw new ConflictException("There is already a pending order");
    }

    const order = Order.create({
      customerId: props.customerId,
      accountId: props.accountId,
      lineItems: [
        PlanOrderProduct.fromPlanAndPrice(plan, props.price)
      ],
      discounts: [],
      shipment: new ShipmentInfo({
        method: ShippingMethod.electronic,
        address: props.customerEmail,
      }),
      customer: new CustomerInfo({
        name: props.customerName ?? "Anonymous",
        email: props.customerEmail,
        phone: null,
        address: null,
      }),
      userData: null,
    });

    const invoice = order.createInvoice();

    let session: CheckoutSession | null = null;

    try {
      session = await this.payments.checkoutOrder(order, invoice);
      await this.orders.saveOrder(order);
      await this.sessions.saveCheckoutSession(session);
      await this.invoices.saveInvoice(invoice);
      this.registry.registerEvents(order.retrieveEvents());
    } catch (e) {
      if (session) {
        await this.payments.cancelOrder(session, "Failed to create order");
      }
      throw e;
    }

    return session.paymentPageURL;
  }

}
