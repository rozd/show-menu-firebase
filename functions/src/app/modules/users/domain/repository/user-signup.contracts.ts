import {User} from "../entity/user.entity";

export interface CreateUserContract {

  createUser(user: User): Promise<void>;

}
