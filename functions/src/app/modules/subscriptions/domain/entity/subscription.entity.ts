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
import {FiniteStateMachine} from "../../../../../lib/fsm/finite-state-machine";
import {SubscriptionExpiredEvent} from "../event/subscription-expired.event";
import {
  SubscriptionCancelledEvent
} from "../event/subscription-cancelled.event";
import {subDays} from "date-fns";
import {SubscriptionExpiringEvent} from "../event/subscription-expiring.event";
import {
  addDuration,
  SubscriptionDuration
} from "../vo/subscription-duration.enum";
import {
  SubscriptionSuspendedEvent
} from "../event/subscription-suspended.event";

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
        suspensionReason: null,
        cancellationReason: null,
      },
    });
    sub.addEvent(new SubscriptionActivatedEvent({subscriptionId: sub.id}));
    return sub;
  }

  get accountId(): AccountId {
    return this.props.accountId;
  }

  // MARK: State

  get status(): SubscriptionStatus {
    return this.props.status;
  }

  fsm = new FiniteStateMachine<SubscriptionStatus>(this.status, [
    {
      source: SubscriptionStatus.active,
      target: SubscriptionStatus.expired,
      action: () => this.addEvent(new SubscriptionExpiredEvent({
        subscriptionId: this.id,
      }))
    },
    {
      source: SubscriptionStatus.expired,
      target: SubscriptionStatus.active,
      action: () => this.addEvent(new SubscriptionActivatedEvent({
        subscriptionId: this.id,
      }))
    },
    {
      source: SubscriptionStatus.active,
      target: SubscriptionStatus.suspended,
      action: () => this.addEvent(new SubscriptionSuspendedEvent({
        subscriptionId: this.id,
      }))
    },
    {
      source: SubscriptionStatus.suspended,
      target: SubscriptionStatus.active,
      action: () => this.addEvent(new SubscriptionActivatedEvent({
        subscriptionId: this.id,
      }))
    },
    {
      source: SubscriptionStatus.active,
      target: SubscriptionStatus.cancelled,
      action: () => this.addEvent(new SubscriptionCancelledEvent({
        subscriptionId: this.id,
      }))
    },
    {
      source: SubscriptionStatus.suspended,
      target: SubscriptionStatus.cancelled,
      action: () => this.addEvent(new SubscriptionCancelledEvent({
        subscriptionId: this.id,
      }))
    },
  ]);

  private updateStatus(status: SubscriptionStatus): void {
    if (this.status === status) {
      return;
    }
    try {
      this.fsm.transition(status);
      this._props.status = status;
    } catch (e) {

    }
  }

  // MARK: Activation

  activate(duration: SubscriptionDuration): void {
    this.updateStatus(SubscriptionStatus.active);
    this._props.expiresAt = addDuration(new Date(), duration);
    this._props.suspensionReason = null;
    this._props.cancellationReason = null;
  }

  // MARK: Suspension

  suspend(reason: string) {
    this.updateStatus(SubscriptionStatus.suspended);
    this._props.suspensionReason = reason;
  }

  // MARK: Cancellation

  cancel(reason: string) {
    this.updateStatus(SubscriptionStatus.cancelled);
    this._props.cancellationReason = reason;

  }

  // MARK: Expiration

  get expiresAt(): Date {
    return this.props.expiresAt;
  }

  expireIfNeeded(): void {
    const now = new Date();
    const yesterday = subDays(now, 1);

    if (this.expiresAt.getTime() <= yesterday.getTime()) {
      this.updateStatus(SubscriptionStatus.expired);
    } else if (this.expiresAt.getTime() <= now.getTime()) {
      this.addEvent(new SubscriptionExpiringEvent({
        subscriptionId: this.id
      }))
    }
  }

  // MARK: Validation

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
