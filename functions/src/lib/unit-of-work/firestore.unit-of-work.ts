import {UnitOfWork} from "./unit-of-work";
import {firestore} from "firebase-admin";
import {DomainEventType} from "../ddd/events/domain-event.contract";

export type FirestoreUnitOfWork<EventType extends DomainEventType, Transaction = firestore.Transaction | firestore.WriteBatch> = UnitOfWork<Transaction, EventType>;
