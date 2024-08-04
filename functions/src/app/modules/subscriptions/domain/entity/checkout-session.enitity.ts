import {EntityId} from "../../../../../lib/ddd/entity/entity";
import {randomUUID} from "crypto";
import {AggregateRoot} from "../../../../../lib/ddd/entity/aggregate-root";
import {CheckoutSessionProps} from "./checkout-session.props";
import {SubscriptionEventType} from "../event/subscription.event-type";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {UserId} from "../../../users/domain/entity/user.entity";
import {
  CheckoutSessionCreatedEvent
} from "../event/checkout-session-created.event";
import {
  CheckoutSessionUpdatedEvent
} from "../event/checkout-session-updated.event";

export class CheckoutSessionId extends EntityId {
  static create(): CheckoutSessionId {
    return new CheckoutSessionId(`checkout-${randomUUID()}`)
  }
}

export class CheckoutSession extends AggregateRoot<CheckoutSessionProps, SubscriptionEventType> {

  static create(
    id: CheckoutSessionId,
    {...data}: Exclude<CheckoutSessionProps, "status">,
    accountId: AccountId,
    payerId: UserId,
  ) {
    const session: CheckoutSession = new CheckoutSession(id, {
      ...data,
      status: "pending",
    });
    session.addEvent(new CheckoutSessionCreatedEvent({
      sessionId: id,
      accountId: accountId,
      payerId: payerId,
    }));
    return session;
  }

  constructor(
    id: CheckoutSessionId,
    {...data}: CheckoutSessionProps,
  ) {
    super(id, data);
  }

  get id(): CheckoutSessionId {
    return this._id as CheckoutSessionId;
  }

  get accountId(): AccountId {
    return this._props.accountId;
  }

  get payerId(): UserId {
    return this._props.payerId;
  }

  updateWithPaymentPageURL(paymentPageURL: string) {
    if (this._props.paymentPageURL === paymentPageURL) {
      return;
    }
    if (this._props.paymentPageURL !== null) {
      throw new Error("Payment page URL already set");
    }
    this._props.paymentPageURL = paymentPageURL;
    this.addEvent(new CheckoutSessionUpdatedEvent({
      accountId: this.accountId,
      payerId: this.payerId,
      sessionId: this.id,
    }));
  }
}
