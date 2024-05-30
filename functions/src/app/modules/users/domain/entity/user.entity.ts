import {Entity, EntityId} from "../../../../../lib/ddd/entity/entity";
import {UserProps} from "./user.props";

export class UserId extends EntityId {
}

export class User extends Entity<UserProps>{

  static create(id: UserId, {...data}: UserProps) {
    return new User(id, data);
  }

  get email(): string | null {
    return this._props.email;
  }

  get createdAt(): Date {
    return this._props.createdAt;
  }

}

