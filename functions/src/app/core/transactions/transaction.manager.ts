import {firestore} from "firebase-admin";
import Transaction = firestore.Transaction;

export interface TransactionManager {
  transaction(handler: (transaction: any) => Promise<void>): Promise<void>;
}

export class FirestoreTransactionManager implements TransactionManager {
  transaction(handler: (transaction: Transaction) => Promise<void>): Promise<void> {
    return firestore().runTransaction(t => {
      return handler(t);
    });
  }
}
