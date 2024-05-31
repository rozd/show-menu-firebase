import {UserId} from "../entity/user.entity";
import {
  DomainEvent,
} from "../../../../../lib/ddd/events/domain-event.contract";
import {DomainEventType} from "../../../../core/events/domain-event-type";

export class UserSignUpEvent extends DomainEvent<DomainEventType, UserSignupEventPayload> {
  constructor(payload: UserSignupEventPayload) {
    super("user.signup", payload);
  }
}

export interface UserSignupEventPayload {
  userId: UserId;
}
