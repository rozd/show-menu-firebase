import {DomainEvent} from "../../../../core/events/event-base";

export class AccountUserAddedEvent extends DomainEvent<AccountUserAddedEventPayload> {
  constructor(payload: AccountUserAddedEventPayload) {
    super("account.user.added", payload);
  }
}

export interface AccountUserAddedEventPayload {
  userId: string;
  accountId: string;
}
