import {EntityId} from "../../../../../lib/ddd/entity/entity";
import {UserProps} from "./user.props";
import {AggregateRoot} from "../../../../../lib/ddd/entity/aggregate-root";
import {DomainEventType} from "../../../../core/events/domain-event-type";
import {UserProfile} from "../vo/user-profile.vo";
import {UserRole} from "../vo/user-role.vo";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {RoleId} from "../../../permissions/domain/entity/role.entity";
import {UserRegisteredEvent} from "../event/user-registered.event";

export class UserId extends EntityId {
}

export class User extends AggregateRoot<UserProps, DomainEventType> {

  static create(id: UserId, {...data}: UserProps, accountId: AccountId) {
    const user = new User(id, data, {}, [
      {
        roleId: new RoleId("owner"),
        context: {
          accountIds: [accountId]
        }
      }
    ]);
    user.addEvent(new UserRegisteredEvent({
      userId: id.value
    }));
    return user;
  }

  constructor(
    id: UserId,
    {...data}: UserProps,
    protected readonly _profile: Readonly<UserProfile>,
    protected readonly _roles: UserRole[]
  ) {
    super(id, data);
  }

  get email(): string | null {
    return this._props.email
  }

  get createdAt(): Date {
    return this._props.createdAt
  }

  get profile(): UserProfile {
    return this._profile
  }

  get roles(): UserRole[] {
    return this._roles
  }

  public validate(): void {
    const accounts = this.roles.find(value => value.roleId.isOwner)?.context.accountIds
    if (!accounts || accounts.length === 0) {
      throw new Error("User must have at least one account");
    }
  }
}

