import {Entity} from "./entity";
import {EventDispatcher} from "../events/event-dispatcher.contract";
import {IEvent} from "../events/event.contract";

export abstract class AggregateRoot<EntityProps, EventType extends string | symbol> extends Entity<EntityProps> {

  private _events: IEvent<EventType, any>[] = [];
  public get events(): IEvent<EventType, any>[] {
    return this._events;
  }

  public addEvent(event: IEvent<EventType, any>): void {
    this._events.push(event);
  }

  public clearEvents(): void {
    this._events = [];
  }

  public async dispatchEvents(
    dispatcher: EventDispatcher<EventType>
  ): Promise<void> {
    await Promise.all(
      this.events.map((event) => {
        dispatcher.dispatch(event);
      })
    );
  }
}
