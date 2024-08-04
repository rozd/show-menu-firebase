import {EntityId} from "../../../../../lib/ddd/entity/entity";
import {randomUUID} from "crypto";
import {AggregateRoot} from "../../../../../lib/ddd/entity/aggregate-root";
import {FeatureEventType} from "../event/feature.event-type";
import {FeatureProps, UpdateFeatureProps} from "./feature.props";
import {FeatureAddedEvent} from "../event/feature-added.event";
import {FeatureCategory} from "../vo/feature-category.enum";
import {LocalizedString} from "../../../shared/vo/localized-string.vo";
import {FeatureUpdatedEvent} from "../event/feature-updated.event";
import {FeatureDeletedEvent} from "../event/feature-removed.event";

export class FeatureId extends EntityId {
  static create(): FeatureId {
    return new FeatureId(`feature-${randomUUID()}`)
  }
}

export class Feature extends AggregateRoot<FeatureProps, FeatureEventType> {

  static create(props: FeatureProps): Feature {
    const feature = new Feature({
      id: FeatureId.create(),
      props
    });
    feature.validate();
    feature.addEvent(new FeatureAddedEvent({featureId: feature.id}));
    return feature;
  }

  get id(): FeatureId {
    return this._id as FeatureId;
  }

  get category(): FeatureCategory {
    return this._props.category;
  }

  get name(): LocalizedString {
    return this._props.name;
  }

  get description(): LocalizedString | null {
    return this._props.description;
  }

  public update(props: UpdateFeatureProps): void {
    this._props.category = props.category || this._props.category;
    this._props.name = props.name || this._props.name;
    this._props.description = props.description || this._props.description;
    this._updatedAt = new Date();
    this.validate();
    this.addEvent(new FeatureUpdatedEvent({featureId: this.id}));
  }

  public delete(): void {
    this.addEvent(new FeatureDeletedEvent({featureId: this.id}));
  }

  public validate(): void {
    if (!this._props.name) {
      throw new Error("Feature name is required");
    }
    if (!this._props.category) {
      throw new Error("Feature category is required");
    }
  }

}
