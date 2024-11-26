import {
  DeleteObjectPermissionContract,
  FetchObjectPermissionContract,
  InsertObjectPermissionContract,
  UpdateObjectPermissionContract
} from "../../domain/repository/permission.contracts";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {UserId} from "../../../users/domain/entity/user.entity";
import {Permission} from "../../domain/vo/permission.vo";
import {
  AccountPermissionRepository
} from "../repository/account-permission.repository";

export class AccountPermissionService implements
  FetchObjectPermissionContract<AccountId>,
  InsertObjectPermissionContract<AccountId>,
  UpdateObjectPermissionContract<AccountId>,
  DeleteObjectPermissionContract<AccountId>

{
  constructor(
    private readonly repository: AccountPermissionRepository,
    private readonly transaction: any,
  ) {
  }

  insert(
    userId: UserId,
    permission: Permission,
    accountId: AccountId,
  ): Promise<void> {
    return this.repository.insert(userId, permission, accountId, this.transaction);
  }

  update(
    userId: UserId,
    permission: Permission,
    accountId: AccountId,
  ): Promise<void> {
    return this.repository.update(userId, permission, accountId, this.transaction);
  }

  delete(
    userId: UserId,
    accountId: AccountId,
  ): Promise<void> {
    return this.repository.delete(userId, accountId, this.transaction);
  }

  fetch(
    userId: UserId,
    accountId: AccountId,
  ): Promise<Permission | null> {
    return this.repository.fetch(userId, accountId, this.transaction);
  }

}
