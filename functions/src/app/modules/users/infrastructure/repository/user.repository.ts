import {CreateUserDTO} from "../dto/create-user.dto";
import {User} from "../../domain/entity/user.entity";

export interface UserRepository {
  createUser: (user: CreateUserDTO) => Promise<void>;
  createInTransaction(
    user: User,
    transaction: any,
  ): Promise<void>
}
