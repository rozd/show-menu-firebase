import {DomainEvent} from "../../../../../lib/ddd/events/domain-event.contract";
import {DomainEventType} from "../../../../core/events/domain-event-type";

export class UserRegisteredEvent extends DomainEvent<DomainEventType, UserRegisteredPayload> {
  constructor(payload: UserRegisteredPayload) {
    super("user.registered", payload);
  }
}

export interface UserRegisteredPayload {
  userId: string;
}
