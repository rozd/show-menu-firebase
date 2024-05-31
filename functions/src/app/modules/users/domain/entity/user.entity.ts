import {EntityId} from "../../../../../lib/ddd/entity/entity";
import {UserProps} from "./user.props";
import {AggregateRoot} from "../../../../../lib/ddd/entity/aggregate-root";
import {DomainEventType} from "../../../../core/events/domain-event-type";
import {UserSignUpEvent} from "../event/user-sign-up.event";

export class UserId extends EntityId {
}

export class User extends AggregateRoot<UserProps, DomainEventType>{

  static create(id: UserId, {...data}: UserProps) {
    return new User(id, data)
  }

  get email(): string | null {
    return this._props.email
  }

  get createdAt(): Date {
    return this._props.createdAt
  }

  onSignUp(): void {
    this.addEvent(new UserSignUpEvent({
      userId: this.id,
    }))
  }
}

