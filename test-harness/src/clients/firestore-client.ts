import * as admin from "firebase-admin";
import { config } from "../config";

export class FirestoreClient {
  private db: admin.firestore.Firestore;

  constructor() {
    if (!admin.apps.length) {
      admin.initializeApp({
        projectId: config.projectId,
      });
    }
    this.db = admin.firestore();
  }

  get firestore(): admin.firestore.Firestore {
    return this.db;
  }

  async getDocument<T = any>(path: string): Promise<T | null> {
    const doc = await this.db.doc(path).get();
    if (!doc.exists) {
      return null;
    }
    return doc.data() as T;
  }

  async setDocument<T extends object = any>(
    path: string,
    data: T,
    merge: boolean = false
  ): Promise<void> {
    await this.db.doc(path).set(data, { merge });
  }

  async updateDocument(path: string, data: Record<string, any>): Promise<void> {
    await this.db.doc(path).update(data);
  }

  async deleteDocument(path: string): Promise<void> {
    await this.db.doc(path).delete();
  }

  async listDocuments(collectionPath: string): Promise<Array<{ id: string; data: any }>> {
    const snapshot = await this.db.collection(collectionPath).get();
    return snapshot.docs.map((doc) => ({ id: doc.id, data: doc.data() }));
  }

  async queryCollection<T = any>(
    collectionPath: string,
    field: string,
    op: admin.firestore.WhereFilterOp,
    value: any
  ): Promise<Array<{ id: string; data: T }>> {
    const snapshot = await this.db.collection(collectionPath).where(field, op, value).get();
    return snapshot.docs.map((doc) => ({ id: doc.id, data: doc.data() as T }));
  }

  async queryCollectionGroup<T = any>(
    collectionId: string,
    field: string,
    op: admin.firestore.WhereFilterOp,
    value: any
  ): Promise<Array<{ id: string; data: T }>> {
    const snapshot = await this.db.collectionGroup(collectionId).where(field, op, value).get();
    return snapshot.docs.map((doc) => ({ id: doc.id, data: doc.data() as T }));
  }

  async clearCollection(collectionPath: string): Promise<void> {
    const snapshot = await this.db.collection(collectionPath).get();
    const batch = this.db.batch();
    snapshot.docs.forEach((doc) => {
      batch.delete(doc.ref);
    });
    await batch.commit();
  }

  async clearDatabase(): Promise<void> {
    const collections = await this.db.listCollections();
    for (const col of collections) {
      const snapshot = await col.get();
      for (const doc of snapshot.docs) {
        // Clear subcollections first if any
        const subcols = await doc.ref.listCollections();
        for (const subcol of subcols) {
          const subDocs = await subcol.get();
          for (const subDoc of subDocs.docs) {
            await subDoc.ref.delete();
          }
        }
        await doc.ref.delete();
      }
    }
  }
}

export const Timestamp = admin.firestore.Timestamp;
export { admin };
export const defaultFirestoreClient = new FirestoreClient();
