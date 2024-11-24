import {EntityId} from "../../../../../lib/ddd/entity/entity";
import {RegisterUserProps, UserProps} from "./user.props";
import {AggregateRoot} from "../../../../../lib/ddd/entity/aggregate-root";
import {DomainEventType} from "../../../../core/events/domain-event-type";
import {UserProfile} from "../vo/user-profile.vo";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {UserRegisteredEvent} from "../event/user-registered.event";
import {UserAccountAddedEvent} from "../event/user-account-added.event";
import {UserAccountRemovedEvent} from "../event/user-account-removed.event";

export class UserId extends EntityId {
  static maybeFromString(value?: string): UserId | null {
    return value ? new UserId(value) : null;
  }
}

export class User extends AggregateRoot<UserProps, DomainEventType> {

  static register(params: RegisterUserProps) {
    const user = new User({
      id: params.userId,
      props: {
        email: params.email,
        profile: {
          name: null,
          avatarURL: null,
        },
        accounts: [],
      }
    });
    user.addEvent(new UserRegisteredEvent({
      userId: user.id.value
    }));
    return user;
  }

  get email(): string | null {
    return this._props.email
  }

  get profile(): UserProfile {
    return this._props.profile
  }

  get accounts(): AccountId[] {
    return this._props.accounts
  }

  public addAccount(accountId: AccountId): void {
    if (this._props.accounts.some(id => id.value === accountId.value)) {
      return;
    }
    this._props.accounts.push(accountId);
    this.addEvent(new UserAccountAddedEvent({
      userId: this.id,
      accountId: accountId
    }));
  }

  public removeAccount(accountId: AccountId): void {
    if (!this._props.accounts.some(id => id.value === accountId.value)) {
      return;
    }
    this._props.accounts = this._props.accounts.filter(id => id.value !== accountId.value);
    this.addEvent(new UserAccountRemovedEvent({
      userId: this.id,
      accountId: accountId
    }));
  }

  public validate(): void {

  }
}

