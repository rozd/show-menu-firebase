import {ModelBase} from "../../../../../lib/ddd/model/model.base";
import {ObjectLiteral} from "../../../../../lib/types/object-literal.type";

export interface UserRoleModel extends ModelBase, ObjectLiteral {
  accountIds: string[];
}
