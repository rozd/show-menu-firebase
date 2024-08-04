import {EntityId} from "../../../../../lib/ddd/entity/entity";
import {randomUUID} from "crypto";
import {AggregateRoot} from "../../../../../lib/ddd/entity/aggregate-root";
import {PlanProps} from "./plan.props";
import {PlanEventType} from "../event/plan.event-type";
import {
  PermissionId
} from "../../../permissions/domain/entity/permission.entity";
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

  static create(
    id: PlanId,
    {...data}: PlanProps,
    features: PlanFeature[],
    prices: PlanPrice[],
  ) {
    const plan =  new Plan(id, data, features, prices);
    plan.validate();
    plan.addEvent(new PlanCreatedEvent({planId: id}));
    return plan;
  }

  constructor(
    id: PlanId,
    {...data}: PlanProps,
    protected _features: PlanFeature[],
    protected _prices: PlanPrice[],
  ) {
    super(id, data);
  }

  get id(): PermissionId {
    return this._id;
  }

  get features(): PlanFeature[] {
    return this._features;
  }

  get prices(): PlanPrice[] {
    return this._prices;
  }

  activate(): void {
    if (this._props.isActive) {
      return;
    }
    this.addEvent(new PlanActivatedEvent({planId: this.id}));
    this.addEvent(new PlanUpdatedEvent({planId: this.id}));
    this._props.isActive = true;
  }

  deactivate(): void {
    if (!this._props.isActive) {
      return;
    }
    this.addEvent(new PlanDeactivatedEvent({planId: this.id}));
    this.addEvent(new PlanUpdatedEvent({planId: this.id}));
    this._props.isActive = false;
  }

  addFeature(feature: PlanFeature): void {
    this._features.push(feature);
    this.addEvent(new PlanFeatureAddedEvent({planId: this.id, feature}));
    this.addEvent(new PlanUpdatedEvent({planId: this.id}));
  }

  removeFeature(feature: PlanFeature): void {
    this._features = this._features.filter(f => f !== feature);
    this.addEvent(new PlanFeatureAddedEvent({planId: this.id, feature}));
    this.addEvent(new PlanUpdatedEvent({planId: this.id}));
  }

  addPrice(price: PlanPrice): void {
    this._prices.push(price);
    this.addEvent(new PlanUpdatedEvent({planId: this.id}));
  }

  removePrice(price: PlanPrice): void {
    this._prices = this._prices.filter(p => p !== price);
    this.addEvent(new PlanUpdatedEvent({planId: this.id}));
  }

  validate() {
    if (this.features.length === 0) {
      throw new Error("Plan must have at least one feature");
    }
    if (this.prices.length === 0) {
      throw new Error("Plan must have at least one price");
    }
  }
}
