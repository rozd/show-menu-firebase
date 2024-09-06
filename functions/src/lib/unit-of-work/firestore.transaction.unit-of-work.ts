import * as admin from "firebase-admin";
import {firestore} from "firebase-admin";
import {FirestoreUnitOfWork} from "./firestore.unit-of-work";

export class FirestoreTransactionUnitOfWork implements FirestoreUnitOfWork<firestore.Transaction> {

  perform<T>(
    work: (transaction: firestore.Transaction) => Promise<T>,
  ): Promise<T> {
    const db = admin.firestore();
    return db.runTransaction(work);
  }

}
