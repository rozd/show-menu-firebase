import {AggregateRoot} from "../../../lib/ddd/entity/aggregate-root";
import * as admin from "firebase-admin";
import {firestore} from "firebase-admin";
import {
  Paginated,
  PaginatedQueryParams,
  RepositoryBase
} from "../../../lib/ddd/repository/repository.base";
import {Mapper} from "../../../lib/ddd/mapper/mapper.interface";
import {ObjectLiteral} from "../../../lib/types/object-literal.type";
import {EntityId} from "../../../lib/ddd/entity/entity";
import Transaction = firestore.Transaction;

export abstract class FirestoreRepositoryBase<
  Aggregate extends AggregateRoot<any, any>,
  Model extends ObjectLiteral,
> implements RepositoryBase<Aggregate, Transaction> {

  constructor(
    private readonly mapper: Mapper<Aggregate, Model>
  ) {}

  abstract get collection(): string

  get firestore(): FirebaseFirestore.Firestore {
    return admin.firestore();
  }

  async insert(entity: Aggregate | Aggregate[]): Promise<void> {
    const entities = Array.isArray(entity) ? entity : [entity];
    const db = this.firestore;
    const batch = db.batch();
    for (let entity of entities) {
      const model = this.mapper.toPersistence(entity);
      const doc = db.collection(this.collection).doc(entity.id.value);
      batch.set(doc, model);
    }
    await batch.commit();
  }

  async update(entity: Aggregate): Promise<void> {
    const db = this.firestore;
    const model = this.mapper.toPersistence(entity);
    const doc = db.collection(this.collection).doc(entity.id.value);
    await doc.set(model, { merge: true });
  }

  async delete(entity: Aggregate): Promise<boolean> {
    const db = this.firestore;
    const doc = db.collection(this.collection).doc(entity.id.value);
    await doc.delete();
    return true;
  }

  async fetch(id: EntityId): Promise<Aggregate | null> {
    const db = this.firestore;
    const doc = db.collection(this.collection).doc(id.value);
    const snp = await doc.get();
    if (!snp.exists) {
      return null;
    }
    return this.mapper.toDomain(snp.data() as Model);
  }

  async fetchAll(): Promise<Aggregate[]> {
    const db = this.firestore;
    const snp = await db.collection(this.collection).get();
    return snp.docs.map(doc => this.mapper.toDomain(doc.data() as Model));
  }

  async fetchAllPaginated(params: PaginatedQueryParams): Promise<Paginated<Aggregate>> {
    throw new Error("Method not implemented.");
  }

  async findByField(field: string, value: any): Promise<Aggregate[]> {
    const db = this.firestore;
    const snp = await db.collection(this.collection).where(field, "==", value).get();
    if (snp.empty) {
      return [];
    }
    return snp.docs.map(doc => this.mapper.toDomain(doc.data() as Model));
  }

  insertInTransaction(entity: Aggregate | Aggregate[], transaction: Transaction): Transaction {
    const entities = Array.isArray(entity) ? entity : [entity];
    const db = this.firestore;
    for (let entity of entities) {
      const model = this.mapper.toPersistence(entity);
      const doc = db.collection(this.collection).doc(entity.id.value);
      transaction.set(doc, model);
    }
    return transaction;
  }

  updateInTransaction(entity: Aggregate, transaction: firestore.Transaction): Transaction {
    const db = this.firestore;
    const model = this.mapper.toPersistence(entity);
    const doc = db.collection(this.collection).doc(entity.id.value);
    transaction.set(doc, model, { merge: true });
    return transaction;
  }

  deleteInTransaction(entity: Aggregate, transaction: firestore.Transaction): Transaction {
    const db = this.firestore;
    const doc = db.collection(this.collection).doc(entity.id.value);
    transaction.delete(doc);
    return transaction;
  }
}


