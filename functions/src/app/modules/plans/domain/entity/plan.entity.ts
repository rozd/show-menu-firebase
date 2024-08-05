import {EntityId} from "../../../../../lib/ddd/entity/entity";
import {randomUUID} from "crypto";
import {AggregateRoot} from "../../../../../lib/ddd/entity/aggregate-root";
import {PlanProps} from "./plan.props";
import {PlanEventType} from "../event/plan.event-type";
import {PlanActivatedEvent} from "../event/plan-activated.event";
import {PlanDeactivatedEvent} from "../event/plan-deactivated.event";
import {PlanUpdatedEvent} from "../event/plan-updated.event";
import {PlanCreatedEvent} from "../event/plan-created.event";
import {PlanFeature} from "../vo/plan-feature.vo";
import {PlanPrice} from "../vo/plan-price.vo";
import {PlanFeatureAddedEvent} from "../event/plan-feature-added.event";

export class PlanId extends EntityId {
  static create(): PlanId {
    return new PlanId(`plan-${randomUUID()}`)
  }
}

export class Plan extends AggregateRoot<PlanProps, PlanEventType> {

  static create(props: PlanProps) {
    const plan =  new Plan({
      id: PlanId.create(),
      props,
    });
    plan.validate();
    plan.addEvent(new PlanCreatedEvent({planId: plan.id}));
    return plan;
  }

  get id(): PlanId {
    return this._id;
  }

  get features(): PlanFeature[] {
    return this._props.features;
  }

  get prices(): PlanPrice[] {
    return this._props.prices;
  }

  activate(): void {
    if (this._props.isActive) {
      return;
    }
    this._props.isActive = true;
    this.addEvent(new PlanActivatedEvent({planId: this.id}));
    this.addEvent(new PlanUpdatedEvent({planId: this.id}));
    this.validate();
  }

  deactivate(): void {
    if (!this._props.isActive) {
      return;
    }
    this._props.isActive = false;
    this.addEvent(new PlanDeactivatedEvent({planId: this.id}));
    this.addEvent(new PlanUpdatedEvent({planId: this.id}));
    this.validate();
  }

  addFeature(feature: PlanFeature): void {
    this._props.features.push(feature);
    this.addEvent(new PlanFeatureAddedEvent({planId: this.id, feature}));
    this.addEvent(new PlanUpdatedEvent({planId: this.id}));
    this.validate();
  }

  removeFeature(feature: PlanFeature): void {
    this._props.features = this._props.features.filter(f => f !== feature);
    this.addEvent(new PlanFeatureAddedEvent({planId: this.id, feature}));
    this.addEvent(new PlanUpdatedEvent({planId: this.id}));
    this.validate();
  }

  addPrice(price: PlanPrice): void {
    this._props.prices.push(price);
    this.addEvent(new PlanUpdatedEvent({planId: this.id}));
    this.validate();
  }

  removePrice(price: PlanPrice): void {
    this._props.prices = this._props.prices.filter(p => p !== price);
    this.addEvent(new PlanUpdatedEvent({planId: this.id}));
    this.validate();
  }

  validate(): void {
    if (!this.features || this.features.length === 0) {
      throw new Error("Plan must have at least one feature");
    }
    if (!this.prices || this.prices.length === 0) {
      throw new Error("Plan must have at least one price");
    }
    const durations = this.prices.map(p => p.duration);
    if (durations.length !== new Set(durations).size) {
      throw new Error("Plan cannot have duplicate durations");
    }
  }
}
