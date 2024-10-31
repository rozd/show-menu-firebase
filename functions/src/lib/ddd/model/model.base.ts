import {Timestamp} from "firebase-admin/firestore";
import {
  RoleTypeUnion
} from "../../../app/modules/permissions/domain/entity/role.entity";

// TODO: rename to DataObject
export interface ModelBase {
  id: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
