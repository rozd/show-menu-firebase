import {User, UserId} from "../entity/user.entity";

export interface FetchUserContract {
  fetchUser: (userId: UserId) => Promise<User | null>;
}

export interface UpdateUserContract {
  update: (user: User) => Promise<void>;
}
