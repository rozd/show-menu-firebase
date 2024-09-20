import {Entity} from "./entity";
import {DomainEventDispatcher} from "../events/domain-event-dispatcher.contract";
import {DomainEvent, DomainEventType} from "../events/domain-event.contract";

export abstract class AggregateRoot<EntityProps, EventType extends DomainEventType> extends Entity<EntityProps> {

  private _events: DomainEvent<EventType, any>[] = [];
  public get events(): DomainEvent<EventType, any>[] {
    return this._events;
  }

  public addEvent(event: DomainEvent<EventType, any>): void {
    this._events.push(event);
  }

  public clearEvents(): void {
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

  public retrieveEvents(): DomainEvent<EventType, any>[] {
    const events = this.events;
    this.clearEvents();
    return events;
  }
}
