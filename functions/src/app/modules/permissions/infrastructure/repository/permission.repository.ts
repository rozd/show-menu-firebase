import {Permission} from "../../domain/vo/permission.vo";
import {UserId} from "../../../users/domain/entity/user.entity";

export interface PermissionRepository<Context, Transaction = any> {

  insert(
    userId: UserId,
    permission: Permission | Permission[],
    context: Context,
    transaction: Transaction,
  ): Promise<void>;

  update(
    userId: UserId,
    permission: Permission | Permission[],
    context: Context,
    transaction: Transaction,
  ): Promise<void>;

  delete(
    userId: UserId,
    context: Context,
    transaction: Transaction,
  ): Promise<void>;

  fetch(
    userId: UserId,
    context: Context,
    transaction: Transaction,
  ): Promise<Permission | null>;

}
