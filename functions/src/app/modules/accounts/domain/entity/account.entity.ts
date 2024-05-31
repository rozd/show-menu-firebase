import {AggregateRoot} from "../../../../../lib/ddd/entity/aggregate-root";
import {AccountProps} from "./account.props";
import {DomainEventType} from "../../../../core/events/domain-event-type";
import {EntityId} from "../../../../../lib/ddd/entity/entity";
import {UserId} from "../../../users/domain/entity/user.entity";
import {AccountUserAddedEvent} from "../event/account-user-added.event";
import {AccountUserRemovedEvent} from "../event/account-user-removed.event";
import { randomUUID } from "crypto";

export class AccountId extends EntityId {

  static create(): AccountId {
    return new AccountId(`account-${randomUUID()}`)
  }
}

export class Account extends AggregateRoot<AccountProps, DomainEventType> {

  static create(id: AccountId, {...data}: AccountProps) {
    const account = new Account(id, data);
    for (const userId of account.userIds) {
      account.addUser(userId);
    }
    return account;
  }

  get id(): AccountId {
    return this._id as AccountId;
  }

  get userIds(): UserId[] {
    return this._props.userIds;
  }

  addUser(userId: UserId) {
    if (this._props.userIds.some(id => userId.value === id.value)) {
      return;
    }
    this._props.userIds.push(userId);
    this.addEvent(new AccountUserAddedEvent({
      userId: userId.value,
      accountId: this.id.value
    }));
  }

  removeUser(userId: UserId): void {
    if (this._props.userIds.none(id => userId.value !== id.value)) {
      return;
    }
    this._props.userIds = this._props.userIds.filter(id => id.value !== userId.value);
    this.addEvent(new AccountUserRemovedEvent({
      userId: userId.value,
      accountId: this.id.value
    }));
  }
}
