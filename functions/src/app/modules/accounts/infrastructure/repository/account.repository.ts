import {CreateAccountDTO} from "../dto/create-account.dto";

export interface AccountRepository {
  create(dto: CreateAccountDTO): Promise<void>;
}
