import * as admin from "firebase-admin";
import {firestore} from "firebase-admin";
import {FirestoreUnitOfWork} from "./firestore.unit-of-work";
import {DomainEventType} from "../../app/core/events/domain-event-type";
import {DomainEventRegistry} from "../ddd/events/domain-event-registry";
import {
  DomainEventDispatcher
} from "../ddd/events/domain-event-dispatcher.contract";

export class FirestoreBatchUnitOfWork implements FirestoreUnitOfWork<DomainEventType, firestore.WriteBatch> {

  constructor(
    private readonly dispatcher: DomainEventDispatcher<DomainEventType>
  ) {
  }

  async perform<T>(
    work: (
      transaction: firestore.WriteBatch,
      registry: DomainEventRegistry<DomainEventType>,
    ) => Promise<T>,
  ): Promise<T> {
    const registry = new DomainEventRegistry<DomainEventType>();

    const db = admin.firestore();
    const batch = db.batch();
    const result = await work(batch, registry);
    await batch.commit();

    try {
      await registry.dispatchEvents(this.dispatcher);
    } catch (e) {
      console.error("Error dispatching events", e);
    }

    return result;
  }

}
