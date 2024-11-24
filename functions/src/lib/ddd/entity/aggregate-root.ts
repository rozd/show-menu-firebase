import {Entity} from "./entity";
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

  public retrieveEvents(): DomainEvent<EventType, any>[] {
    const events = this.events;
    this.clearEvents();
    return events;
  }
}
