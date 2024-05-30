import {CreateUserDTO} from "../dto/create-user.dto";

export interface UserRepository {
  createUser: (user: CreateUserDTO) => Promise<void>;
}
