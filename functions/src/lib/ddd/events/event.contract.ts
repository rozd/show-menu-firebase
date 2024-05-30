export interface IEvent<EventType, EventPayload> {
  readonly type: EventType;
  readonly payload: Readonly<EventPayload>;
}
