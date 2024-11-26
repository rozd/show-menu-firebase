import {
  RegisterUserContract
} from "../../domain/repository/register-user.contract";
import {UserRepository} from "../repository/user.repository";
import {User} from "../../domain/entity/user.entity";

export class RegisterUserService implements RegisterUserContract {
  constructor(
    private readonly repository: UserRepository,
    private readonly transaction: any,
  ) {
  }

  async registerUser(user: User): Promise<void> {
    await this.repository.insert(user, null, this.transaction);
  }
}
