import {
  FetchAccountContract
} from "../../../accounts/domain/repository/account.contracts";
import {
  FetchPlanContract
} from "../../../plans/domain/repository/plans.contracts";
import {Order} from "../entity/order.entity";
import {OrderProduct} from "../vo/order-product.vo";
import {CreateOrderContract} from "../repository/order.contracts";
import {
  CancelOrderCheckoutContract,
  CheckoutOrderContract
} from "../repository/payment-processing.contracts";
import {
  DomainEventDispatcher
} from "../../../../../lib/ddd/events/domain-event-dispatcher.contract";
import {OrderEventType} from "../event/order.event-type";
import {SubscriptionEventType} from "../event/subscription.event-type";
import {PurchaseSubscriptionProps} from "../entity/subscription.props";
import {DomainEventType} from "../../../../core/events/domain-event-type";

export class PurchaseSubscriptionUseCase {
  constructor(
    private readonly accountsService: FetchAccountContract,
    private readonly productsService: FetchPlanContract,
    private readonly ordersService: CreateOrderContract,
    private readonly paymentsService: CheckoutOrderContract & CancelOrderCheckoutContract,
    private readonly dispatcher: DomainEventDispatcher<DomainEventType>
  ) {
  }

  async execute(props: PurchaseSubscriptionProps): Promise<string> {
    const account = await this.accountsService.fetch(props.accountId);
    if (!account) {
      throw new Error("Account not found");
    }

    const product = await this.productsService.fetchPlan(props.productId);
    if (!product) {
      throw new Error("Product not found");
    }
    if (!product.isActive) {
      throw new Error("Product is not active");
    }
    if (!product.isValidPrice(props.price)) {
      throw new Error("Invalid price");
    }

    const order = Order.create({
      customerId: props.customerId.value,
      accountId: props.accountId.value,
      products: [
        new OrderProduct({
          productId: product.id,
          productName: product.SKU,
          productPrice: props.price.price,
          productDetails: {
            duration: props.price.duration
          },
          quantity: 1,
        })
      ],
      discounts: [],
      userInfo: null,
    });

    const session = await this.paymentsService.checkout(order);

    try {
      await this.ordersService.create(order, session);
      await order.dispatchEvents(this.dispatcher as DomainEventDispatcher<OrderEventType>);
      await session.dispatchEvents(this.dispatcher as DomainEventDispatcher<SubscriptionEventType>);
      return session.paymentPageURL;
    } catch (e) {
      await this.paymentsService.cancel(session, "Failed to create order");
      throw e;
    }
  }

}
