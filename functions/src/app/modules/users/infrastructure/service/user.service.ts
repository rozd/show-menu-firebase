import {User} from "../../domain/entity/user.entity";
import {
  CreateUserContract
} from "../../domain/repository/user-signup.contracts";
import {UserRepository} from "../repository/user.repository";
import {UserRoleRepository} from "../repository/user-role.repository";

export class UserService implements CreateUserContract {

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
}
