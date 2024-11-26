import {DomainEvent} from "../../../../../lib/ddd/events/domain-event.contract";
import {DomainEventType} from "../../../../core/events/domain-event-type";
import {UserId} from "../entity/user.entity";
import {AccountId} from "../../../accounts/domain/entity/account.entity";

export class UserAccountRemovedEvent extends DomainEvent<DomainEventType, UserAccountRemovedEventPayload> {
  constructor(payload: UserAccountRemovedEventPayload) {
    super("user.account.removed", payload);
  }
}

export interface UserAccountRemovedEventPayload {
  userId: UserId;
  accountId: AccountId;
}
