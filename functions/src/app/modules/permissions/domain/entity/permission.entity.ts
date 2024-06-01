import {Entity, EntityId} from "../../../../../lib/ddd/entity/entity";
import {LocalizedString} from "../../../shared/vo/localized-string.vo";

export type PermissionType = "addMenu" | "addMenuItem" | "addMenuCategory";

export class PermissionId extends EntityId {
  constructor(type: PermissionType) {
    super(type);
  }
}

export class Permission extends Entity<any> {

  get id(): PermissionId {
    return this._id;
  }

  get props(): PermissionProps {
    return this._props;
  }

  validate() {}
}

export interface PermissionProps {
  name: LocalizedString
  description: LocalizedString
}
