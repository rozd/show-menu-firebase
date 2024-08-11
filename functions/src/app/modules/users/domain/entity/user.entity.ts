import {EntityId} from "../../../../../lib/ddd/entity/entity";
import {RegisterUserProps, UserProps} from "./user.props";
import {AggregateRoot} from "../../../../../lib/ddd/entity/aggregate-root";
import {DomainEventType} from "../../../../core/events/domain-event-type";
import {UserProfile} from "../vo/user-profile.vo";
import {UserRole} from "../vo/user-role.vo";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {RoleId} from "../../../permissions/domain/entity/role.entity";
import {UserRegisteredEvent} from "../event/user-registered.event";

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
        },
        roles: [
          {
            roleId: new RoleId("owner"),
            context: {
              accountIds: [accountId]
            }
          }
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

  public validate(): void {
    const accounts = this.roles.find(value => value.roleId.isOwner)?.context.accountIds
    if (!accounts || accounts.length === 0) {
      throw new Error("User must have at least one account");
    }
  }
}

