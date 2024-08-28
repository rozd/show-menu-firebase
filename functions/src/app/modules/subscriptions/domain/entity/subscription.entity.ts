import {AggregateRoot} from "../../../../../lib/ddd/entity/aggregate-root";
import {CreateSubscriptionProps, SubscriptionProps} from "./subscription.props";
import {SubscriptionEventType} from "../event/subscription.event-type";
import {EntityId} from "../../../../../lib/ddd/entity/entity";
import {randomUUID} from "crypto";
import {
  SubscriptionActivatedEvent
} from "../event/subscription-activated.event";
import {SubscriptionStatus} from "../vo/subscription-status";
import {AccountId} from "../../../accounts/domain/entity/account.entity";

export class SubscriptionId extends EntityId {
  static create(): SubscriptionId {
    return new SubscriptionId(`sub:${randomUUID()}`);
  }
}

export class Subscription extends AggregateRoot<SubscriptionProps, SubscriptionEventType> {

  static create(props: CreateSubscriptionProps): Subscription {
    const sub = new Subscription({
      id: SubscriptionId.create(),
      props: {
        ...props,
        status: SubscriptionStatus.active,
      },
    });
    sub.addEvent(new SubscriptionActivatedEvent({subscriptionId: sub.id}));
    return sub;
  }

  get accountId(): AccountId {
    return this.props.accountId;
  }

  get status(): SubscriptionStatus {
    return this.props.status;
  }

  public validate(): void {
    if (!this.props.accountId) {
      throw new Error("Account ID is required");
    }
    if (!this.props.orderId) {
      throw new Error("Order ID is required");
    }
    if (!this.props.planId) {
      throw new Error("Plan ID is required");
    }
    if (!this.props.startedAt) {
      throw new Error("Subscription start date is required");
    }
    if (!this.props.expiresAt) {
      throw new Error("Subscription expiration date is required");
    }

  }

}
