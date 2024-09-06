import * as admin from "firebase-admin";
import {firestore} from "firebase-admin";
import {FirestoreUnitOfWork} from "./firestore.unit-of-work";

export class FirestoreBatchUnitOfWork implements FirestoreUnitOfWork<firestore.WriteBatch> {

  async perform<T>(
    work: (transaction: firestore.WriteBatch) => Promise<T>,
  ): Promise<T> {
    const db = admin.firestore();
    const batch = db.batch();
    const result = await work(batch);
    await batch.commit();
    return result;
  }

}
