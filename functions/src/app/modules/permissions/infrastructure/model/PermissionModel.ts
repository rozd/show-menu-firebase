import {PermissionTypeUnion} from "../../domain/vo/permission-type.enum";
import {ObjectLiteral} from "../../../../../lib/types/object-literal.type";

export interface PermissionModel extends ObjectLiteral {
  role: string,
  permissions: PermissionTypeUnion[]
}
