import {CreateAccountDTO} from "../dto/create-account.dto";
import {Account} from "../../domain/entity/account.entity";

export interface AccountRepository {
  create(dto: CreateAccountDTO): Promise<void>;
  createInTransaction(
    account: Account,
    transaction: any,
  ): Promise<void>;
}
