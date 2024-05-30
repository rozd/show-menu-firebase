import {CreateUserDTO} from "../dto/create-user.dto";
import {User} from "../../domain/entity/user.entity";

export class UserMapper {
  static toCreateUserDTO(user: User): CreateUserDTO {
    return {
      userId: user.id.value,
      email: user.email,
      createdAt: user.createdAt,
    }
  }
}
