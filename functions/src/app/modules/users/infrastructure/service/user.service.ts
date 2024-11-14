import {User, UserId} from "../../domain/entity/user.entity";
import {
  CreateUserContract
} from "../../domain/repository/user-signup.contracts";
import {UserRepository} from "../repository/user.repository";
import {UserRoleRepository} from "../repository/user-role.repository";
import {FetchUserContract} from "../../domain/repository/user.contracts";

export class UserService implements CreateUserContract, FetchUserContract {

  constructor(
    private readonly repository: UserRepository,
    private readonly rolesRepository: UserRoleRepository,
    private readonly transaction: any,
  ) {
  }

  async createUser(user: User): Promise<void> {
    await this.repository.insert(user, null, this.transaction);
    await this.rolesRepository.insert(user.roles, user.id, this.transaction);
  }

  async fetchUser(userId: UserId): Promise<User | null> {
    const roles = await this.rolesRepository.fetchAll(userId);
    const user = await this.repository.fetch(userId, null, this.transaction, prop => {
      if (prop === "roles") {
        return roles;
      }
    });
    if (!user) {
      return null;
    }
    return user;
  }
}
