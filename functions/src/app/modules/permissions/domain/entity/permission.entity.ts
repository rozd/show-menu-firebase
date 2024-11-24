import {Entity, EntityId} from "../../../../../lib/ddd/entity/entity";
import {RoleId} from "./role.entity";

export type PermissionType = "addMenu" | "addMenuItem" | "addMenuCategory";

export class PermissionId extends EntityId {
  constructor(type: PermissionType) {
    super(type);
  }
}

export class Permission extends Entity<PermissionProps> {

  get id(): PermissionId {
    return this._id;
  }
  validate() {}
}

export interface PermissionProps {
  role: RoleId
  permissions: PermissionType[]
}
