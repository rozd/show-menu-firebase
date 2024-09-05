import * as admin from "firebase-admin";
import {firestore} from "firebase-admin";
import {
  Paginated,
  PaginatedQueryParams,
  RepositoryBase
} from "../../../lib/ddd/repository/repository.base";
import {Mapper} from "../../../lib/ddd/mapper/mapper.interface";
import {ObjectLiteral} from "../../../lib/types/object-literal.type";
import {Entity, EntityId} from "../../../lib/ddd/entity/entity";
import Transaction = firestore.Transaction;
import WhereFilterOp = firestore.WhereFilterOp;

export abstract class FirestoreRepositoryBase<
  EntityT extends Entity<any>,
  Model extends ObjectLiteral,
  Context,
> implements RepositoryBase<EntityT, Context, Transaction> {

  constructor(
    private readonly mapper: Mapper<EntityT, Model>
  ) {}

  abstract collection(context: Context): string

  get firestore(): FirebaseFirestore.Firestore {
    return admin.firestore();
  }

  async insert(entity: EntityT | EntityT[], context: Context): Promise<void> {
    const entities = Array.isArray(entity) ? entity : [entity];
    const db = this.firestore;
    const batch = db.batch();
    for (let entity of entities) {
      const model = this.mapper.toPersistence(entity);
      const doc = db.collection(this.collection(context)).doc(entity.id.value);
      batch.set(doc, model);
    }
    await batch.commit();
  }

  async update(entity: EntityT | EntityT[], context: Context): Promise<void> {
    const entities = Array.isArray(entity) ? entity : [entity];
    const db = this.firestore;
    const batch = db.batch();
    for (let entity of entities) {
      const model = this.mapper.toPersistence(entity);
      const doc = db.collection(this.collection(context)).doc(entity.id.value);
      batch.set(doc, model, { merge: true });
    }
    await batch.commit();
  }

  async delete(entity: EntityT, context: Context): Promise<boolean> {
    const db = this.firestore;
    const doc = db.collection(this.collection(context)).doc(entity.id.value);
    await doc.delete();
    return true;
  }

  async fetch(id: EntityId, context: Context): Promise<EntityT | null> {
    const db = this.firestore;
    const doc = db.collection(this.collection(context)).doc(id.value);
    const snp = await doc.get();
    if (!snp.exists) {
      return null;
    }
    return this.mapper.toDomain(snp.data() as Model);
  }

  async fetchAll(context: Context): Promise<EntityT[]> {
    const db = this.firestore;
    const snp = await db.collection(this.collection(context)).get();
    return snp.docs.map(doc => this.mapper.toDomain(doc.data() as Model));
  }

  async fetchAllPaginated(params: PaginatedQueryParams): Promise<Paginated<EntityT>> {
    throw new Error("Method not implemented.");
  }

  async findByField(field: string, operator: WhereFilterOp, value: any, context: Context): Promise<EntityT[]> {
    value = value instanceof Date ? firestore.Timestamp.fromDate(value) : value;
    const db = this.firestore;
    const snp = await db.collection(this.collection(context))
      .where(field, operator, value)
      .get();
    if (snp.empty) {
      return [];
    }
    return snp.docs.map(doc => this.mapper.toDomain(doc.data() as Model));
  }

  async ids(context: Context): Promise<EntityId[]> {
    const db = this.firestore;
    let docs = await db.collection(this.collection(context)).listDocuments();
    return docs.map(doc => new EntityId(doc.id));
  }

  insertInTransaction(
    entity: EntityT | EntityT[],
    context: Context,
    transaction: Transaction,
  ): Transaction {
    const entities = Array.isArray(entity) ? entity : [entity];
    const db = this.firestore;
    for (let entity of entities) {
      const model = this.mapper.toPersistence(entity);
      const doc = db.collection(this.collection(context)).doc(entity.id.value);
      transaction.set(doc, model);
    }
    return transaction;
  }

  updateInTransaction(
    entity: EntityT,
    context: Context,
    transaction: firestore.Transaction,
  ): Transaction {
    const db = this.firestore;
    const model = this.mapper.toPersistence(entity);
    const doc = db.collection(this.collection(context)).doc(entity.id.value);
    transaction.set(doc, model, { merge: true });
    return transaction;
  }

  deleteInTransaction(
    entity: EntityT,
    context: Context,
    transaction: firestore.Transaction,
  ): Transaction {
    const db = this.firestore;
    const doc = db.collection(this.collection(context)).doc(entity.id.value);
    transaction.delete(doc);
    return transaction;
  }
}


