import {AggregateRoot} from "../../../../../lib/ddd/entity/aggregate-root";
import {AccountProps} from "./account.props";
import {DomainEventType} from "../../../../core/events/domain-event-type";
import {EntityId} from "../../../../../lib/ddd/entity/entity";
import {UserId} from "../../../users/domain/entity/user.entity";
import {randomUUID} from "crypto";

export class AccountId extends EntityId {

  static create(): AccountId {
    return new AccountId(`account-${randomUUID()}`)
  }

  static maybeFromString(value?: string): AccountId | null {
    return value ? new AccountId(value) : null;
  }
}

export class Account extends AggregateRoot<AccountProps, DomainEventType> {

  get id(): AccountId {
    return this._id as AccountId;
  }

  get name(): string {
    return this.props.name;
  }

  get creator(): UserId {
    return this.props.creator;
  }

  public validate(): void {
    if (this.name.length === 0) {
      throw new Error("Account name is required");
    }
    if (!this.creator) {
      throw new Error("Account creator is required");
    }
  }

}
