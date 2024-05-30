import {DomainEvent} from "../../../../core/events/event-base";
import {UserId} from "../entity/user.entity";

export class UserSignupEvent extends DomainEvent<UserSignupEventPayload> {
  constructor(payload: UserSignupEventPayload) {
    super("user.signup", payload);
  }
}

export interface UserSignupEventPayload {
  userId: UserId;
}
