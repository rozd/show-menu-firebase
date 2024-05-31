import {
  DomainEventDispatcher
} from "../../lib/ddd/events/domain-event-dispatcher.contract";
import {DomainEventType} from "../core/events/domain-event-type";
import {
  UserSignUpUseCase
} from "../modules/users/domain/usecase/user-signup.usecase";

import * as context from "../core/context";
import {
  UserSignUpEvent,
  UserSignupEventPayload
} from "../modules/users/domain/event/user-sign-up.event";
import {
  UserSignupHandler
} from "../modules/accounts/application/handler/user-signup.handler";
import {
  CreateAccountOnUserSignupUseCase
} from "../modules/accounts/domain/usecase/create-account-on-user-signup.usecase";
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

export default function registerDomainEventHandlers(
  dispatcher: DomainEventDispatcher<DomainEventType>,
) {

  dispatcher.addListener<UserSignupEventPayload>("user.signup", async event => {
    const handler = new UserSignupHandler(
      new CreateAccountOnUserSignupUseCase(
        context.accountService,
        context.dispatcher as DomainEventDispatcher<DomainEventType>
      ),
    );
    await handler.handle(event as UserSignUpEvent);
  });
}

export function registerInfrastructureEventHandlers(
  broker: InfrastructureEventBroker,
) {
  broker.listen<InfrastructureEventType>(async (event: InfrastructureEvent<InfrastructureEventType, any>) => {
    switch (event.type) {
    case "user.created":
      const userCreatedHandler = new UserCreatedHandler(
        new UserSignUpUseCase(
          context.userService,
          context.dispatcher as DomainEventDispatcher<DomainEventType>
        )
      )
      return userCreatedHandler.handle(event as UserCreatedInfrastructureEvent);
    case "user.deleted":
      const userDeletedHandler = new UserDeletedHandler(
        new UserDeletedUseCase()
      )
      return userDeletedHandler.handle(event as UserDeletedInfrastructureEvent);
    }
  });
}
