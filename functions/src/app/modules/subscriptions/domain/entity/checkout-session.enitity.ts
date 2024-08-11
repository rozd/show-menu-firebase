import {EntityId} from "../../../../../lib/ddd/entity/entity";
import {randomUUID} from "crypto";
import {AggregateRoot} from "../../../../../lib/ddd/entity/aggregate-root";
import {
  CheckoutSessionProps,
  CreateCheckoutSessionProps
} from "./checkout-session.props";
import {SubscriptionEventType} from "../event/subscription.event-type";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {UserId} from "../../../users/domain/entity/user.entity";
import {
  CheckoutSessionCreatedEvent
} from "../event/checkout-session-created.event";

export class CheckoutSessionId extends EntityId {
  static create(): CheckoutSessionId {
    return new CheckoutSessionId(`checkout-${randomUUID()}`)
  }
}

export class CheckoutSession extends AggregateRoot<CheckoutSessionProps, SubscriptionEventType> {

  static create(data: CreateCheckoutSessionProps) {
    const session = new CheckoutSession({
      id: CheckoutSessionId.create(),
      props: {...data, status: "pending"}
    });
    session.addEvent(new CheckoutSessionCreatedEvent({
      sessionId: session.id,
      accountId: session.accountId,
      customerId: session.customerId,
    }));
    return session;
  }

  get id(): CheckoutSessionId {
    return this._id as CheckoutSessionId;
  }

  get accountId(): AccountId {
    return this._props.accountId;
  }

  get customerId(): UserId {
    return this._props.customerId;
  }

  get paymentPageURL(): string {
    return this._props.paymentPageURL
  }

  validate(): void {
    if (!this._props.customerId) {
      throw new Error("Customer ID is required");
    }
    if (!this._props.accountId) {
      throw new Error("Account ID is required");
    }
    if (!this._props.paymentPageURL || !this._props.paymentPageURL.length) {
      throw new Error("Payment page URL is required");
    }
  }
}
