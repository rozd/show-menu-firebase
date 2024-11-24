import {UserId} from "../../../users/domain/entity/user.entity";
import {Permission} from "../vo/permission.vo";

export interface InsertObjectPermissionContract<Object> {
  insert(
    userId: UserId,
    permission: Permission,
    object: Object,
  ): Promise<void>
}

export interface UpdateObjectPermissionContract<Object> {
  update(
    userId: UserId,
    permission: Permission,
    object: Object,
  ): Promise<void>
}

export interface FetchObjectPermissionContract<Object> {
  fetch(
    userId: UserId,
    object: Object,
  ): Promise<Permission | null>
}

export interface DeleteObjectPermissionContract<Object> {
  delete(
    userId: UserId,
    object: Object,
  ): Promise<void>
}
