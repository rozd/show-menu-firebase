import {User, UserId} from "../../domain/entity/user.entity";
import {
  CreateUserContract
} from "../../domain/repository/user-signup.contracts";
import {UserRepository} from "../repository/user.repository";
import {
  FetchUserContract,
  UpdateUserContract
} from "../../domain/repository/user.contracts";

export class UserService implements CreateUserContract, FetchUserContract, UpdateUserContract {

  constructor(
    private readonly repository: UserRepository,
    private readonly transaction: any,
  ) {
  }

  async createUser(user: User): Promise<void> {
    await this.repository.insert(user, null, this.transaction);
  }

  async fetchUser(userId: UserId): Promise<User | null> {
    const user = await this.repository.fetch(userId, null, this.transaction);
    if (!user) {
      return null;
    }
    return user;
  }

  update(user: User): Promise<void> {
    return this.repository.update(user, null, this.transaction);
  }
}
