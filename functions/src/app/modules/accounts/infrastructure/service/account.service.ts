import {Account} from "../../domain/entity/account.entity";
import {CreateAccountContract} from "../../domain/repository/account.contracts";
import {AccountRepository} from "../repository/account.repository";
import {AccountMapper} from "../mapper/account.mapper";

export class AccountService implements CreateAccountContract {
  constructor(
    private repository: AccountRepository
  ) {
  }

  async create(account: Account): Promise<void> {
    return this.repository.create(
      AccountMapper.toCreateDTO(account)
    )
  }
}
