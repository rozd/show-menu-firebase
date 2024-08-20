// import {FetchOrderContract} from "../repository/order.contracts";
// import {SaveSubscriptionContract} from "../repository/subscription.contracts";
// import {DomainEventType} from "../../../../core/events/domain-event-type";
// import {
//   DomainEventDispatcher
// } from "../../../../../lib/ddd/events/domain-event-dispatcher.contract";
// import {AccountId} from "../../../accounts/domain/entity/account.entity";
// import {PlanId} from "../../../plans/domain/entity/plan.entity";
// import {OrderId} from "../entity/order.entity";
// import {Subscription} from "../entity/subscription.entity";
//
// export class ActivateSubscriptionUseCase {
//   constructor(
//     private readonly orders: FetchOrderContract,
//     private readonly subscriptions: SaveSubscriptionContract,
//     private readonly dispatcher: DomainEventDispatcher<DomainEventType>
//   ) {}
//
//   async execute(
//     accountId: AccountId,
//     orderId: OrderId,
//     planId: PlanId,
//   ): Promise<void> {
//     const order = await this.orders.fetchOrder(orderId);
//     if (!order) {
//       throw new Error("Order not found");
//     }
//
//     const subscription = Subscription.create({
//       accountId,
//       orderId,
//       planId,
//       startedAt:
//     })
//
//   }
// }
