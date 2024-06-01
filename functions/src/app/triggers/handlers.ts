import {
  DomainEventDispatcher
} from "../../lib/ddd/events/domain-event-dispatcher.contract";
import {DomainEventType} from "../core/events/domain-event-type";

import * as context from "../core/context";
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
import {
  RegisterUserUseCase
} from "../modules/users/domain/usecase/register-user-use.case";

export default function registerDomainEventHandlers(
  dispatcher: DomainEventDispatcher<DomainEventType>,
) {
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
        new RegisterUserUseCase(
          context.userRegisterService,
          context.dispatcher as DomainEventDispatcher<DomainEventType>
        )
      )
      return userCreatedHandler.handle(event as UserCreatedInfrastructureEvent);
    case "user.deleted":
      const userDeletedHandler = new UserDeletedHandler(
        new DeleteUserUsecase()
      )
      return userDeletedHandler.handle(event as UserDeletedInfrastructureEvent);
    }
  });
}
