import {DomainEvent} from "../../../../core/events/event-base";

export class AccountUserRemovedEvent extends DomainEvent<AccountUserRemovedEventPayload> {
  constructor(payload: AccountUserRemovedEventPayload) {
    super("account.user.removed", payload);
  }
}

export interface AccountUserRemovedEventPayload {
  userId: string;
  accountId: string;
}
