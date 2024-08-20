import {EntityId} from "../../../../../lib/ddd/entity/entity";
import {randomUUID} from "crypto";
import {AggregateRoot} from "../../../../../lib/ddd/entity/aggregate-root";
import {PlanProps, UpdatePlanProps} from "./plan.props";
import {PlanEventType} from "../event/plan.event-type";
import {PlanActivatedEvent} from "../event/plan-activated.event";
import {PlanDeactivatedEvent} from "../event/plan-deactivated.event";
import {PlanUpdatedEvent} from "../event/plan-updated.event";
import {PlanCreatedEvent} from "../event/plan-created.event";
import {PlanFeature} from "../vo/plan-feature.vo";
import {PlanPrice} from "../vo/plan-price.vo";
import {PlanFeatureAddedEvent} from "../event/plan-feature-added.event";
import {FeatureId} from "./feature.entity";
import {NotFoundException} from "../../../../../lib/exceptions";
import {LocalizedString} from "../../../shared/vo/localized-string.vo";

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

  get name(): LocalizedString {
    return this._props.name;
  }

  get SKU(): string {
    return this._props.SKU;
  }

  get isActive(): boolean {
    return this._props.isActive;
  }

  get features(): PlanFeature[] {
    return this._props.features;
  }

  get prices(): PlanPrice[] {
    return this._props.prices;
  }

  update(props: UpdatePlanProps): void {
    this._props.name = props.name ?? this._props.name;
    this._props.description = props.description ?? this._props.description;
    this.addEvent(new PlanUpdatedEvent({planId: this.id}));
    this.validate();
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

  removeFeature(featureId: FeatureId): void {
    const feature = this.features.find(f => f.featureId.value === featureId.value);
    if (!feature) {
      throw new NotFoundException({
        message: `Feature with id ${featureId.value} not found in plan ${this.id.value}`,
      });
    }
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

  isValidPrice(price: PlanPrice): boolean {
    return this.prices.some(p => p.equals(price));
  }

  validate(): void {
    if (!this.SKU || this.SKU.length === 0) {
      throw new Error("Plan must have a SKU");
    }
    if (!this.features || this.features.length === 0) {
      throw new Error("Plan must have at least one feature");
    }
    if (!this.prices || this.prices.length === 0) {
      throw new Error("Plan must have at least one price");
    }
    const featureIds = this.features.map(f => f.featureId.value);
    if (featureIds.length !== new Set(featureIds).size) {
      throw new Error("Plan cannot have duplicate features");
    }
    const durations = this.prices.map(p => p.duration);
    if (durations.length !== new Set(durations).size) {
      throw new Error("Plan cannot have duplicate durations");
    }
  }
}
