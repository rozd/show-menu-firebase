import {Account} from "../../domain/entity/account.entity";
import {
  RepositoryBase
} from "../../../../../lib/ddd/repository/repository.base";

export type AccountRepository = RepositoryBase<Account, null>
