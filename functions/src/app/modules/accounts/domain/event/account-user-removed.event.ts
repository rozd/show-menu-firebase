import {
  DomainEvent,
} from "../../../../../lib/ddd/events/domain-event.contract";
import {DomainEventType} from "../../../../core/events/domain-event-type";

export class AccountUserRemovedEvent extends DomainEvent<DomainEventType, AccountUserRemovedEventPayload> {
  constructor(payload: AccountUserRemovedEventPayload) {
    super("account.user.removed", payload);
  }
}

export interface AccountUserRemovedEventPayload {
  userId: string;
  accountId: string;
}
