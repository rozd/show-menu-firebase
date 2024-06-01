import {AggregateRoot} from "../../../../../lib/ddd/entity/aggregate-root";
import {AccountProps} from "./account.props";
import {DomainEventType} from "../../../../core/events/domain-event-type";
import {EntityId} from "../../../../../lib/ddd/entity/entity";
import {UserId} from "../../../users/domain/entity/user.entity";
import {AccountUserAddedEvent} from "../event/account-user-added.event";
import {AccountUserRemovedEvent} from "../event/account-user-removed.event";
import {randomUUID} from "crypto";
import {AccountCreatedEvent} from "../event/account-created.event";

export class AccountId extends EntityId {

  static create(): AccountId {
    return new AccountId(`account-${randomUUID()}`)
  }
}

export class Account extends AggregateRoot<AccountProps, DomainEventType> {

  static create(id: AccountId, {...data}: AccountProps, ownerId: UserId) {
    const account = new Account(id, data, [ownerId]);
    account.addEvent(new AccountCreatedEvent({
      accountId: id.value
    }));
    account.addEvent(new AccountUserAddedEvent({
      userId: ownerId.value,
      accountId: id.value
    }));
    return account;
  }

  constructor(
    id: AccountId,
    {...data}: AccountProps,
    protected _userIds: UserId[]
  ) {
    super(id, data);
  }

  get id(): AccountId {
    return this._id as AccountId;
  }

  get userIds(): UserId[] {
    return this._userIds;
  }

  addUser(userId: UserId) {
    if (this.userIds.some(id => userId.value === id.value)) {
      return;
    }
    this.userIds.push(userId);
    this.addEvent(new AccountUserAddedEvent({
      userId: userId.value,
      accountId: this.id.value
    }));
  }

  removeUser(userId: UserId): void {
    if (this._userIds.none(id => userId.value !== id.value)) {
      return;
    }
    this._userIds = this._userIds.filter(id => id.value !== userId.value);
    this.addEvent(new AccountUserRemovedEvent({
      userId: userId.value,
      accountId: this.id.value
    }));
  }

  public validate(): void {
    if (this.userIds.length === 0) {
      throw new Error("Account must have at least one user");
    }
  }

}
