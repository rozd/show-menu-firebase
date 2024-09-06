import {UnitOfWork} from "./unit-of-work";
import {firestore} from "firebase-admin";

export type FirestoreUnitOfWork<Transaction = firestore.Transaction | firestore.WriteBatch> = UnitOfWork<Transaction>;
