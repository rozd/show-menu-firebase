import {DomainEvent} from "../../../../../lib/ddd/events/domain-event.contract";
import {DomainEventType} from "../../../../core/events/domain-event-type";

export class AccountCreatedEvent extends DomainEvent<DomainEventType, AccountCreatedEventPayload> {
  constructor(payload: AccountCreatedEventPayload) {
    super("account.user.added", payload);
  }
}

export interface AccountCreatedEventPayload {
  accountId: string;
}
