import { User } from "../../domain/entity/user.entity";
import {CreateUser} from "../../domain/repository/user-signup.contracts";
import {UserRepository} from "../repository/user.repository";
import {UserMapper} from "../mapper/user.mapper";

export class UserService implements CreateUser {

  constructor(
    private readonly repository: UserRepository,
  ) {
  }

  async createUser(user: User): Promise<void> {
    return this.repository.createUser(
      UserMapper.toCreateUserDTO(user),
    );
  }

}
