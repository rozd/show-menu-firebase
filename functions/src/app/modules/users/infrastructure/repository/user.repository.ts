import {User} from "../../domain/entity/user.entity";
import {
  RepositoryBase
} from "../../../../../lib/ddd/repository/repository.base";
import {UserEnrichment} from "../../appllication/mapper/user.mapper";

export type UserRepository = RepositoryBase<User, null, any, UserEnrichment>
