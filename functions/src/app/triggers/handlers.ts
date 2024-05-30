import {EventDispatcher} from "../../lib/ddd/events/event-dispatcher.contract";
import {EventType} from "../core/events/event-type";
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

const userCreatedHandler = new UserCreatedHandler(
  new UserSignUpUseCase(context.userService)
);

export default function registerHandlers(dispatcher: EventDispatcher<EventType>) {
  dispatcher.addHandler<UserCreatedEventPayload>("user.created", async event => {
    await userCreatedHandler.handle(event as UserCreatedEvent);
  });
}
