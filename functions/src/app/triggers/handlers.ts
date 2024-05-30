import {EventDispatcher} from "../../lib/ddd/events/event-dispatcher.contract";
import {DomainEventType, EventType} from "../core/events/event-type";
import {
  UserCreatedHandler
} from "../modules/users/appllication/handler/user-created.handler";
import {
  UserSignUpUseCase
} from "../modules/users/domain/usecase/user-signup.usecase";

import * as context from "../core/context";
import {
  UserCreatedEvent,
  UserCreatedEventPayload
} from "../modules/users/infrastructure/event/user-created.event";
import {
  UserSignupEvent,
  UserSignupEventPayload
} from "../modules/users/domain/event/user-signup.event";
import {
  UserSignupHandler
} from "../modules/accounts/application/handler/user-signup.handler";
import {
  CreateAccountOnUserSignupUseCase
} from "../modules/accounts/domain/usecase/create-account-on-user-signup.usecase";

const userCreatedHandler = new UserCreatedHandler(
  new UserSignUpUseCase(
    context.userService,
    context.dispatcher as EventDispatcher<DomainEventType>
  )
);

const userSignupHandler = new UserSignupHandler(
  new CreateAccountOnUserSignupUseCase(
    context.accountService,
    context.dispatcher as EventDispatcher<DomainEventType>
  ),
);

export default function registerHandlers(dispatcher: EventDispatcher<EventType>) {
  dispatcher.addHandler<UserCreatedEventPayload>("user.created", async event => {
    await userCreatedHandler.handle(event as UserCreatedEvent);
  });
  dispatcher.addHandler<UserSignupEventPayload>("user.signup", async event => {
    await userSignupHandler.handle(event as UserSignupEvent);
  });
}
