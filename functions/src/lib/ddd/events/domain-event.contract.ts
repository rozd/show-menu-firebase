export type DomainEventType = string | symbol;

export abstract class DomainEvent<TypeT extends DomainEventType, PayloadT> {
  protected constructor(
    public readonly type: TypeT,
    public readonly payload: PayloadT) {
  }
}
