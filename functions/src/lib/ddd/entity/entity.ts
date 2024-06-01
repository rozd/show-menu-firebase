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

export abstract class Entity<T> {
  protected readonly _id: EntityId;
  protected readonly _props: T;

  protected constructor(id: EntityId, props: T) {
    this._id = id;
    this._props = props;
  }

  get id(): EntityId {
    return this._id;
  }

  public abstract validate(): void;
}
