import {
  ArgumentInvalidException,
  ConflictException,
  NotFoundException
} from "../../../../../lib/exceptions";
import {Order} from "../../../subscriptions/domain/entity/order.entity";
import {
  PlanOrderProduct
} from "../../../subscriptions/domain/vo/plan-order-product.vo";
import {ShipmentInfo} from "../../../subscriptions/domain/vo/shipment-info.vo";
import {
  ShippingMethod
} from "../../../subscriptions/domain/vo/shipping-method.enum";
import {CustomerInfo} from "../../../subscriptions/domain/vo/customer-info.vo";
import {
  FetchAccountContract
} from "../../../accounts/domain/repository/account.contracts";
import {
  FetchPlanContract
} from "../../../plans/domain/repository/plans.contracts";
import {
  SaveOrderContract
} from "../../../subscriptions/domain/repository/order.contracts";
import {PaymentGateway} from "../../infrastructure/service/payment-gateway";
import {Invoice} from "../../../subscriptions/domain/entity/invoice.entity";
import {
  DomainEventRegistry
} from "../../../../../lib/ddd/events/domain-event-registry";
import {PurchaseSubscriptionProps} from "../entity/purchase.props";
import {
  FetchUserContract
} from "../../../users/domain/repository/user.contracts";
import {
  SaveInvoiceContract
} from "../../../subscriptions/domain/repository/invoice.contracts";

export class PurchaseSubscriptionUseCase {
  constructor(
    private readonly accounts: FetchAccountContract,
    private readonly products: FetchPlanContract,
    private readonly orders: SaveOrderContract,
    private readonly users: FetchUserContract,
    private readonly invoices: SaveInvoiceContract,
    private readonly payments: PaymentGateway,
    private readonly registry: DomainEventRegistry<any>,
  ) {}

  async execute(props: PurchaseSubscriptionProps): Promise<Invoice> {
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

    const customer = await this.users.fetchUser(props.customerId);
    if (!customer) {
      throw new NotFoundException("Customer not found");
    }

    const pendingSessions = await this.payments.findPendingCheckoutSession({
      accountId: props.accountId.value,
    });
    if (pendingSessions.length > 0) {
      throw new ConflictException("There is already a pending order");
    }

    const order: Order = Order.create({
      customerId: props.customerId,
      accountId: props.accountId,
      lineItems: [
        PlanOrderProduct.fromPlanAndPrice(plan, props.price)
      ],
      discounts: [],
      shipment: new ShipmentInfo({
        method: ShippingMethod.electronic,
        address: customer.email,
      }),
      customer: new CustomerInfo({
        name: customer.profile.name ?? "Anonymous",
        email: customer.email,
        phone: null,
        address: null,
      }),
      userData: null,
    });

    const invoice = order.createInvoice();

    await this.invoices.saveInvoice(invoice);
    await this.orders.saveOrder(order);
    this.registry.registerEvents(order.retrieveEvents());

    return invoice;
  }

}
