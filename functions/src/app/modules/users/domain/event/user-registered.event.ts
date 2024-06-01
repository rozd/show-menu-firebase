import {DomainEvent} from "../../../../../lib/ddd/events/domain-event.contract";
import {DomainEventType} from "../../../../core/events/domain-event-type";

export class UserRegisteredEvent extends DomainEvent<DomainEventType, UserAccountCreatedEventPayload> {
  constructor(payload: UserAccountCreatedEventPayload) {
    super("user.registered", payload);
  }
}

export interface UserAccountCreatedEventPayload {
  userId: string;
}
