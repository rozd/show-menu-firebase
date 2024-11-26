import {DomainEvent} from "../../../../../lib/ddd/events/domain-event.contract";
import {DomainEventType} from "../../../../core/events/domain-event-type";

/**
 * @deprecated
 */
export class AccountUserAddedEvent extends DomainEvent<DomainEventType, AccountUserAddedEventPayload> {
  constructor(payload: AccountUserAddedEventPayload) {
    super("account.user.added", payload);
  }
}

export interface AccountUserAddedEventPayload {
  userId: string;
  accountId: string;
}
