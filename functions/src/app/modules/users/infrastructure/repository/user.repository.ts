import {User} from "../../domain/entity/user.entity";
import {
  RepositoryBase
} from "../../../../../lib/ddd/repository/repository.base";

export type UserRepository = RepositoryBase<User, null>
