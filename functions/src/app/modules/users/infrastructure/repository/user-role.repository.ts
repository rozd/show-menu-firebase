import {
  RepositoryBase
} from "../../../../../lib/ddd/repository/repository.base";
import {UserId} from "../../domain/entity/user.entity";
import {UserRole} from "../../domain/entity/user-role.entity";

export type UserRoleRepository = RepositoryBase<UserRole, UserId>
