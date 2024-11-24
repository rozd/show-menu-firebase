import {EntityId} from "../../../../../lib/ddd/entity/entity";
import {RegisterUserProps, UserProps} from "./user.props";
import {AggregateRoot} from "../../../../../lib/ddd/entity/aggregate-root";
import {DomainEventType} from "../../../../core/events/domain-event-type";
import {UserProfile} from "../vo/user-profile.vo";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {UserRegisteredEvent} from "../event/user-registered.event";
import {UserRole} from "./user-role.entity";

export class UserId extends EntityId {
  static maybeFromString(value?: string): UserId | null {
    return value ? new UserId(value) : null;
  }
}

export class User extends AggregateRoot<UserProps, DomainEventType> {

  static register(params: RegisterUserProps, accountId: AccountId) {
    const user = new User({
      id: params.userId,
      props: {
        email: params.email,
        profile: {
          name: null,
          avatarURL: null,
        },
        roles: [
          UserRole.createAccountOwner(accountId)
        ]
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

  get roles(): UserRole[] {
    return this._props.roles
  }
  set roles(value: UserRole[]) {
    this._props.roles = value
  }

  public validate(): void {
    const accounts = this.roles.find(role => role.id.isOwner)?.context.accountIds
    if (!accounts || accounts.length === 0) {
      throw new Error("User must have at least one account");
    }
  }
}

