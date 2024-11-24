import {DomainEvent, DomainEventType} from "./domain-event.contract";
import {DomainEventDispatcher} from "./domain-event-dispatcher.contract";

export class DomainEventRegistry<EventType extends DomainEventType> {
  private _events: DomainEvent<EventType, any>[] = [];
  public get events(): DomainEvent<EventType, any>[] {
    return this._events;
  }

  registerEvents(
    events: DomainEvent<EventType, any>[],
  ) {
    this._events.push(...events);
  }

  clearEvents(): void {
    this._events = [];
  }

  public async dispatchEvents(
    dispatcher: DomainEventDispatcher<EventType>
  ): Promise<void> {
    await Promise.all(
      this.events.map((event) => {
        dispatcher.dispatch(event);
      })
    );
    this.clearEvents();
  }
}
