import {User} from "../entity/user.entity";

export interface RegisterUserContract {
  registerUser(user: User): Promise<void>
}
