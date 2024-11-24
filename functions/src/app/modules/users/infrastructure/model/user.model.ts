import {ModelBase} from "../../../../../lib/ddd/model/model.base";
import {ObjectLiteral} from "../../../../../lib/types/object-literal.type";

export interface UserModel extends ModelBase, ObjectLiteral {
  email: string | null;
  name: string | null;
  avatarURL: string | null;
  accounts: string[];
}
