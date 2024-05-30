import {User} from "../entity/user.entity";

export interface CreateUser {

  createUser(user: User): Promise<void>;

}

export interface GetTimestamp {

    fetchServerTimestamp(): Promise<number>;
}
