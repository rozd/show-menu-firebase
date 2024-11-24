import {Guard} from "../../utils/guard";
import {
  ArgumentInvalidException,
  ArgumentNotProvidedException, ArgumentOutOfRangeException
} from "../../exceptions";
import {convertPropsToObject} from "../../utils/convert-to-plain-object";

export class EntityId {
  constructor(private readonly _value: string) {}

  get value(): string {
    return this._value;
  }

  toString(): string {
    return this._value;
  }

  toDebugString(): string {
    return `EntityId(${this._value})`;
  }
}

export interface BaseEntityProps {
  id: EntityId;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateEntityProps<T> {
  id: EntityId;
  props: T;
  createdAt?: Date;
  updatedAt?: Date;
}

export abstract class Entity<PropsT> {
  protected readonly _id: EntityId;
  protected readonly _props: PropsT;
  protected readonly _createdAt: Date;
  protected _updatedAt: Date;

  constructor({
    id,
    createdAt,
    updatedAt,
    props,
  }: CreateEntityProps<PropsT>) {
    this._id = id;
    this.validateProps(props);
    const now = new Date();
    this._createdAt = createdAt || now;
    this._updatedAt = updatedAt || now;
    this._props = props;
    this.validate();
  }

  get id(): EntityId {
    return this._id;
  }

  get createdAt(): Date {
    return this._createdAt;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }

  public get props(): PropsT & BaseEntityProps {
    const propsCopy = {
      id: this._id,
      createdAt: this._createdAt,
      updatedAt: this._updatedAt,
      ...this._props,
    };
    return Object.freeze(propsCopy);
  }

  public toObject(): unknown {
    const plainProps = convertPropsToObject(this.props);
    const result = {
      id: this._id,
      createdAt: this._createdAt,
      updatedAt: this._updatedAt,
      ...plainProps,
    };
    return Object.freeze(result);
  }

  public abstract validate(): void;

  private validateProps(props: PropsT): void {
    const MAX_PROPS = 50;

    if (Guard.isEmpty(props)) {
      throw new ArgumentNotProvidedException(
        "Entity props should not be empty",
      );
    }
    if (typeof props !== "object") {
      throw new ArgumentInvalidException(
        "Entity props should be an object",
      );
    }
    if (Object.keys(props as any).length > MAX_PROPS) {
      throw new ArgumentOutOfRangeException(
        `Entity props should not have more than ${MAX_PROPS} properties`,
      );
    }
  }
}
