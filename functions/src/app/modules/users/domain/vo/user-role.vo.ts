import {RoleId} from "../../../permissions/domain/entity/role.entity";
import {UserRoleContext} from "./user-role-context.vo";

export interface UserRole {
  roleId: RoleId;
  context: UserRoleContext;
}
