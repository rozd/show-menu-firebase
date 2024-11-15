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
  OrderCompletedEvent,
  OrderCompletedEventPayload
} from "../modules/subscriptions/domain/event/order-completed.event";
import {
  OrderCompleteHandler
} from "../modules/subscriptions/application/handler/order-complete.handler";
import {
  CheckExpiredSubscriptionsHandler
} from "../modules/subscriptions/application/handler/check-expired-subscriptions.handler";
import {
  CheckExpiredSubscriptionsInfrastructureEvent
} from "../modules/subscriptions/infrastructure/event/check-expired-subscriptions.infrastructure-event";

export default function registerDomainEventHandlers(
  dispatcher: DomainEventDispatcher<DomainEventType>,
) {
  dispatcher.addListener<OrderCompletedEventPayload>("order.completed", async event => {
    const handler = new OrderCompleteHandler(
      context().activateSubscriptionUseCaseFactory
    );
    await handler.handle(event as OrderCompletedEvent);
  });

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
    }
  });
}
