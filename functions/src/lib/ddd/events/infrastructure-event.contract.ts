export type InfrastructureEventType = string | symbol;

export abstract class InfrastructureEvent<TypeT extends InfrastructureEventType, PayloadT> {
  protected constructor(
    public readonly type: TypeT,
    public readonly payload: PayloadT) {
  }
}
