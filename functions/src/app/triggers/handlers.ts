import {
  DomainEventDispatcher
} from "../../lib/ddd/events/domain-event-dispatcher.contract";
import {DomainEventType} from "../core/events/domain-event-type";

import {
  InfrastructureEventBroker
} from "../../lib/ddd/events/infrastructure-event-broker.contract";
import {
  InfrastructureEventType
} from "../core/events/infrastructure-event-type";
import {
  UserCreatedHandler
} from "../modules/users/appllication/handler/user-created.handler";
import {
  InfrastructureEvent
} from "../../lib/ddd/events/infrastructure-event.contract";
import {
  UserDeletedHandler
} from "../modules/users/appllication/handler/user-deleted.handler";
import {
  UserDeletedInfrastructureEvent
} from "../modules/users/infrastructure/event/user-deleted.event";
import {
  UserCreatedInfrastructureEvent
} from "../modules/users/infrastructure/event/user-created.infrastructure-event";
import context from "../core/context";
import {
  CheckExpiredSubscriptionsHandler
} from "../modules/subscriptions/application/handler/check-expired-subscriptions.handler";
import {
  CheckExpiredSubscriptionsInfrastructureEvent
} from "../modules/subscriptions/infrastructure/event/check-expired-subscriptions.infrastructure-event";
import {
  CheckoutSessionUpdatedHandler
} from "../modules/purchases/application/handler/checkout-session-updated.handler";
import {
  CheckoutSessionUpdatedInfrastructureEvent
} from "../modules/purchases/infrastructure/event/checkout-session-updated.infrastructure-event";
import * as purchases
  from "../modules/purchases/application/handler/payment-status-added.handler";
import * as subscriptions
  from "../modules/subscriptions/application/handler/payment-status-added.handler";
import {
  PaymentStatusAddedInfrastructureEvent
} from "../modules/purchases/infrastructure/event/payment-status-added-infrastructure.event";
import * as users
  from "../modules/users/appllication/handler/account-created.handler";
import * as permissions
  from "../modules/permissions/application/handler/account-created.handler";
import {
  AccountCreatedInfrastructureEvent
} from "../modules/accounts/infrastructure/event/account-created.infrastructure-event";


export default function registerDomainEventHandlers(
  dispatcher: DomainEventDispatcher<DomainEventType>,
) {
  // dispatcher.addListener<OrderCompletedEventPayload>("order.completed", async event => {
  //   const handler = new OrderCompleteHandler(
  //     context().activateSubscriptionUseCaseFactory
  //   );
  //   await handler.handle(event as OrderCompletedEvent);
  // });

  // dispatcher.addListener<UserSignupEventPayload>("user.signup", async event => {
  //   const handler = new UserSignupHandler(
  //     new CreateAccountOnUserSignupUseCase(
  //       context.accountService,
  //       context.dispatcher as DomainEventDispatcher<DomainEventType>
  //     ),
  //   );
  //   await handler.handle(event as UserSignUpEvent);
  // });

}

export function registerInfrastructureEventHandlers(
  broker: InfrastructureEventBroker,
) {
  broker.listen<InfrastructureEventType>(async (event: InfrastructureEvent<InfrastructureEventType, any>) => {
    switch (event.type) {
    case "user.created":
      const userCreatedHandler = new UserCreatedHandler(
        context().registerUserUseCaseFactory,
        context().registerAdminUseCaseFactory,
      )
      return userCreatedHandler.handle(event as UserCreatedInfrastructureEvent);
    case "user.deleted":
      const userDeletedHandler = new UserDeletedHandler(
        new DeleteUserUseCase()
      )
      return userDeletedHandler.handle(event as UserDeletedInfrastructureEvent);
    case "subscription.check-expired":
      const handler = new CheckExpiredSubscriptionsHandler(
        context().checkExpiredSubscriptionsUseCaseFactory
      )
      return handler.handle(event as CheckExpiredSubscriptionsInfrastructureEvent);
    case "checkout-session.updated":
      const sessionUpdatedHandler = new CheckoutSessionUpdatedHandler(
        context().updateOrderWithCheckoutSessionUseCaseFactory
      )
      return sessionUpdatedHandler.handle(event as CheckoutSessionUpdatedInfrastructureEvent);
    case "payment-status.added":
      const purchasesPaymentStatusAddedHandler = new purchases.PaymentStatusAddedHandler(
        context().updateInvoiceWithPaymentStatusUseCaseFactory
      )
      const subscriptionsPaymentStatusAddedHandler = new subscriptions.PaymentStatusAddedHandler(
        context().activateSubscriptionUseCaseFactory,
        context().suspendSubscriptionUseCaseFactory,
        context().cancelSubscriptionUseCaseFactory,
      )
      await purchasesPaymentStatusAddedHandler.handle(event as PaymentStatusAddedInfrastructureEvent);
      await subscriptionsPaymentStatusAddedHandler.handle(event as PaymentStatusAddedInfrastructureEvent);
      break;
    case "account.created":
      const usersAccountCreatedHandler = new users.AccountCreatedHandler(
        context().registerAccountUseCaseFactory,
      )
      const permissionsAccountCreatedHandler = new permissions.AccountCreatedHandler(
        context().setInitialAccountPermissionsUseCaseFactory,
      )
      await usersAccountCreatedHandler.handle(event as AccountCreatedInfrastructureEvent);
      await permissionsAccountCreatedHandler.handle(event as AccountCreatedInfrastructureEvent);
      break;
    }
  });
}
