import * as admin from "firebase-admin";
import {firestore} from "firebase-admin";
import {FirestoreUnitOfWork} from "./firestore.unit-of-work";
import {DomainEventType} from "../../app/core/events/domain-event-type";
import {DomainEventRegistry} from "../ddd/events/domain-event-registry";
import {
  DomainEventDispatcher
} from "../ddd/events/domain-event-dispatcher.contract";
import {error} from "firebase-functions/logger";

export class FirestoreTransactionUnitOfWork implements FirestoreUnitOfWork<DomainEventType, firestore.Transaction> {

  constructor(
    private readonly dispatcher: DomainEventDispatcher<DomainEventType>
  ) {
  }

  async perform<T>(
    work: (
      transaction: firestore.Transaction,
      registry: DomainEventRegistry<DomainEventType>
    ) => Promise<T>,
  ): Promise<T> {
    const events = new DomainEventRegistry<DomainEventType>();

    const db = admin.firestore();
    const result = await db.runTransaction(async (transaction) => {
      return await work(transaction, events);
    });

    try {
      await events.dispatchEvents(this.dispatcher);
    } catch (e) {
      error("Error dispatching events", e);
    }

    return result;
  }

}
