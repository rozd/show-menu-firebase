import * as admin from "firebase-admin";
import {
  Paginated,
  PaginatedQueryParams,
  RepositoryBase
} from "../../../lib/ddd/repository/repository.base";
import {Enrich, Mapper} from "../../../lib/ddd/mapper/mapper.interface";
import {ObjectLiteral} from "../../../lib/types/object-literal.type";
import {Entity, EntityId} from "../../../lib/ddd/entity/entity";
import {
  Timestamp,
  Transaction,
  WhereFilterOp,
  WriteBatch,
  DocumentSnapshot
} from "firebase-admin/firestore";

type TransactionOrWriteBatch = Transaction | WriteBatch | undefined;

export abstract class FirestoreRepositoryBase<
  EntityT extends Entity<any>,
  Model extends ObjectLiteral,
  Context,
  Enrichment = any,
> implements RepositoryBase<EntityT, Context, TransactionOrWriteBatch, Enrichment> {

  constructor(
    private readonly mapper: Mapper<EntityT, Model, any, Enrichment>
  ) {}

  abstract collection(context: Context): string

  get firestore(): FirebaseFirestore.Firestore {
    return admin.firestore();
  }

  async ids(context: Context): Promise<EntityId[]> {
    const db = this.firestore;
    let docs = await db.collection(this.collection(context)).listDocuments();
    return docs.map(doc => new EntityId(doc.id));
  }

  // insert

  async insert(
    entity: EntityT | EntityT[],
    context: Context,
    transaction: TransactionOrWriteBatch,
  ): Promise<void> {
    if (transaction instanceof Transaction) {
      return this.insertInTransaction(entity, context, transaction);
    } else if (transaction instanceof WriteBatch) {
      return this.insertInBatch(entity, context, transaction);
    } else {
      return this.insertOutTransaction(entity, context);
    }
  }

  async insertInTransaction(
    entity: EntityT | EntityT[],
    context: Context,
    transaction: Transaction,
  ): Promise<void> {
    const entities = Array.isArray(entity) ? entity : [entity];
    const db = this.firestore;
    for (let entity of entities) {
      const model = this.mapper.toPersistence(entity);
      const doc = db.collection(this.collection(context)).doc(entity.id.value);
      transaction.set(doc, model);
    }
  }

  async insertInBatch(
    entity: EntityT | EntityT[],
    context: Context,
    batch: WriteBatch,
  ): Promise<void> {
    const entities = Array.isArray(entity) ? entity : [entity];
    const db = this.firestore;
    for (let entity of entities) {
      const model = this.mapper.toPersistence(entity);
      const doc = db.collection(this.collection(context)).doc(entity.id.value);
      batch.set(doc, model);
    }
  }

  async insertOutTransaction(
    entity: EntityT | EntityT[],
    context: Context,
  ): Promise<void> {
    const entities = Array.isArray(entity) ? entity : [entity];
    const db = this.firestore;
    for (let entity of entities) {
      const model = this.mapper.toPersistence(entity);
      const doc = db.collection(this.collection(context)).doc(entity.id.value);
      await doc.set(model);
    }
  }

  // update

  async update(
    entity: EntityT | EntityT[],
    context: Context,
    transaction: TransactionOrWriteBatch,
  ): Promise<void> {
    if (transaction instanceof Transaction) {
      return this.updateInTransaction(entity, context, transaction);
    } else if (transaction instanceof WriteBatch) {
      return this.updateInBatch(entity, context, transaction);
    } else {
      return this.updateOutTransaction(entity, context);
    }
  }

  async updateInBatch(
    entity: EntityT | EntityT[],
    context: Context,
    batch: WriteBatch,
  ): Promise<void> {
    const entities = Array.isArray(entity) ? entity : [entity];
    const db = this.firestore;
    for (let entity of entities) {
      const model = this.mapper.toPersistence(entity);
      const doc = db.collection(this.collection(context)).doc(entity.id.value);
      batch.set(doc, model, { merge: true });
    }
  }

  async updateInTransaction(
    entity: EntityT | EntityT[],
    context: Context,
    transaction: Transaction,
  ): Promise<void> {
    const entities = Array.isArray(entity) ? entity : [entity];
    const db = this.firestore;
    for (let entity of entities) {
      const model = this.mapper.toPersistence(entity);
      const doc = db.collection(this.collection(context)).doc(entity.id.value);
      transaction.set(doc, model, { merge: true });
    }
  }

  async updateOutTransaction(
    entity: EntityT | EntityT[],
    context: Context,
  ): Promise<void> {
    const entities = Array.isArray(entity) ? entity : [entity];
    const db = this.firestore;
    for (let entity of entities) {
      const model = this.mapper.toPersistence(entity);
      const doc = db.collection(this.collection(context)).doc(entity.id.value);
      await doc.set(model, { merge: true });
    }
  }

  // delete

  async delete(
    entity: EntityT,
    context: Context,
    transaction: TransactionOrWriteBatch,
  ): Promise<void> {
    if (transaction instanceof Transaction) {
      return this.deleteInTransaction(entity, context, transaction);
    } else if (transaction instanceof WriteBatch) {
      return this.deleteInBatch(entity, context, transaction);
    } else {
      return this.deleteOutTransaction(entity, context);
    }
  }

  async deleteInBatch(
    entity: EntityT,
    context: Context,
    batch: WriteBatch,
  ): Promise<void> {
    const db = this.firestore;
    const doc = db.collection(this.collection(context)).doc(entity.id.value);
    batch.delete(doc);
  }

  async deleteInTransaction(
    entity: EntityT,
    context: Context,
    transaction: Transaction,
  ): Promise<void> {
    const db = this.firestore;
    const doc = db.collection(this.collection(context)).doc(entity.id.value);
    transaction.delete(doc);
  }

  async deleteOutTransaction(
    entity: EntityT,
    context: Context,
  ): Promise<void> {
    const db = this.firestore;
    const doc = db.collection(this.collection(context)).doc(entity.id.value);
    await doc.delete();
  }

  // fetch

  async fetch(
    id: EntityId,
    context: Context,
    transaction: TransactionOrWriteBatch,
    enrich?: Enrich<Enrichment>,
  ): Promise<EntityT | null> {
    if (transaction instanceof Transaction) {
      return this.fetchInTransaction(id, context, transaction, enrich);
    }
    const db = this.firestore;
    const doc = db.collection(this.collection(context)).doc(id.value);
    const snp = await doc.get();
    if (!snp.exists) {
      return null;
    }
    return this.toDomain(snp, enrich);
  }

  async fetchInTransaction(
    id: EntityId,
    context: Context,
    transaction: Transaction,
    enrich?: Enrich<Enrichment>,
  ): Promise<EntityT | null> {
    const db = this.firestore;
    const doc = db.collection(this.collection(context)).doc(id.value);
    const snp = await transaction.get(doc);
    if (!snp.exists) {
      return null;
    }
    return this.toDomain(snp, enrich);
  }

  // w/o transaction

  async fetchAll(
    context: Context,
    enrich?: Enrich<Enrichment>,
  ): Promise<EntityT[]> {
    const db = this.firestore;
    const snp = await db.collection(this.collection(context)).get();
    return snp.docs.map(doc => this.mapper.toDomain(doc.data() as Model, enrich));
  }

  async fetchAllPaginated(
    params: PaginatedQueryParams,
  ): Promise<Paginated<EntityT>> {
    throw new Error("Method not implemented.");
  }

  async findByField(
    field: string,
    operator: WhereFilterOp,
    value: any,
    context: Context,
    enrich?: Enrich<Enrichment>,
  ): Promise<EntityT[]> {
    value = value instanceof Date ? Timestamp.fromDate(value) : value;
    const db = this.firestore;
    const snp = await db.collection(this.collection(context))
      .where(field, operator, value)
      .get();
    if (snp.empty) {
      return [];
    }
    return snp.docs.map(doc => this.mapper.toDomain(doc.data() as Model, enrich));
  }

  // MARK: Serialization

  toDomain(snapshot: DocumentSnapshot, enrich?: Enrich<Enrichment>): EntityT {
    const data = snapshot.data();
    return this.mapper.toDomain({
      ...data,
      // createdAt: snapshot.createTime,
      // updatedAt: snapshot.updateTime
    } as unknown as Model, enrich)
  }
}

// TODO: introduce FirestoreDataConverter
