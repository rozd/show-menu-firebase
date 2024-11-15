import {User, UserId} from "../entity/user.entity";

export interface RegisterUserContract {
  registerUser(user: User): Promise<void>
}

export interface RegisterAdminContract {
  registerAdmin(userId: UserId, email: string): Promise<void>
}
