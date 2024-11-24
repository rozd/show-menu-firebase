import {DomainEvent} from "../../../../../lib/ddd/events/domain-event.contract";
import {DomainEventType} from "../../../../core/events/domain-event-type";
import {UserId} from "../entity/user.entity";
import {AccountId} from "../../../accounts/domain/entity/account.entity";

export class UserAccountAddedEvent extends DomainEvent<DomainEventType, UserAccountAddedEventPayload> {
  constructor(payload: UserAccountAddedEventPayload) {
    super("user.account.added", payload);
  }
}

export interface UserAccountAddedEventPayload {
  userId: UserId;
  accountId: AccountId;
}
