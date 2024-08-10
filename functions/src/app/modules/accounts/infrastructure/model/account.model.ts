import {ModelBase} from "../../../../../lib/ddd/model/model.base";
import {ObjectLiteral} from "../../../../../lib/types/object-literal.type";

export interface AccountModel extends ModelBase, ObjectLiteral {
  accountId: string;
  userIds: string[];
}
