import {Account} from "../../domain/entity/account.entity";
import {CreateAccountDTO} from "../dto/create-account.dto";

export class AccountMapper {
  static toCreateDTO(account: Account): CreateAccountDTO {
    return {
      accountId: account.id.value,
      userIds: account.userIds.map(id => id.value)
    };
  }
}
