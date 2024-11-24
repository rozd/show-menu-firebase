import {Entity} from "../../../../../lib/ddd/entity/entity";
import {UserRoleProps} from "./user-role.props";
import {UserRoleContext} from "../vo/user-role-context.vo";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {RoleId, RoleType} from "../../../permissions/domain/entity/role.entity";

export class UserRole extends Entity<UserRoleProps> {

  static createAccountOwner(accountId: AccountId): UserRole {
    return new UserRole({
      id: new RoleId(RoleType.owner),
      props: {
        context: {
          accountIds: [accountId]
        }
      }
    });
  }

  override get id(): RoleId {
    return super.id as RoleId;
  }

  get context(): UserRoleContext {
    return this.props.context;
  }

  public validate(): void {
    if (!this.props.context) {
      throw new Error("UserRole must have a context");
    }
    if (this.props.context.accountIds.length === 0) {
      throw new Error("UserRole must have at least one account id");
    }
  }
}
