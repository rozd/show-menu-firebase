import {PermissionRepository} from "../permission.repository";
import {Transaction, WriteBatch} from "firebase-admin/firestore";
import {Permission} from "../../../domain/vo/permission.vo";
import {UserId} from "../../../../users/domain/entity/user.entity";
import * as admin from "firebase-admin";
import {PermissionModel} from "../../model/PermissionModel";
import {
  PermissionType,
  PermissionTypeUnion
} from "../../../domain/vo/permission-type.enum";
import {RoleType} from "../../../domain/entity/role.entity";

type TransactionOrWriteBatch = Transaction | WriteBatch | undefined;

export abstract class FirestorePermissionRepositoryBase<
  Context,
> implements PermissionRepository<Context, TransactionOrWriteBatch> {

  abstract collection(context: Context): string;

  get firestore(): FirebaseFirestore.Firestore {
    return admin.firestore();
  }

  // Insert

  async insert(
    userId: UserId,
    permission: Permission | Permission[],
    context: Context,
    transaction: TransactionOrWriteBatch,
  ): Promise<void> {
    if (transaction instanceof Transaction) {
      return this.insertInTransaction(userId, permission, context, transaction);
    } else if (transaction instanceof WriteBatch) {
      return this.insertInBatch(userId, permission, context, transaction);
    } else {
      return this.insertOutTransaction(userId, permission, context);
    }
  }

  async insertInTransaction(
    userId: UserId,
    permission: Permission | Permission[],
    context: Context,
    transaction: Transaction,
  ): Promise<void> {
    const entities = Array.isArray(permission) ? permission : [permission];
    const db = this.firestore;
    for (let entity of entities) {
      const model = this.toPersistence(entity);
      const doc = db.collection(this.collection(context)).doc(userId.value);
      transaction.set(doc, model);
    }
  }

  async insertInBatch(
    userId: UserId,
    permission: Permission | Permission[],
    context: Context,
    batch: WriteBatch,
  ): Promise<void> {
    const entities = Array.isArray(permission) ? permission : [permission];
    const db = this.firestore;
    for (let entity of entities) {
      const model = this.toPersistence(entity);
      const doc = db.collection(this.collection(context)).doc(userId.value);
      batch.set(doc, model);
    }
  }

  async insertOutTransaction(
    userId: UserId,
    permission: Permission | Permission[],
    context: Context,
  ): Promise<void> {
    const entities = Array.isArray(permission) ? permission : [permission];
    const db = this.firestore;
    for (let entity of entities) {
      const model = this.toPersistence(entity);
      const doc = db.collection(this.collection(context)).doc(userId.value);
      await doc.set(model);
    }
  }

  // update

  async update(
    userId: UserId,
    permission: Permission | Permission[],
    context: Context,
    transaction: TransactionOrWriteBatch,
  ): Promise<void> {
    if (transaction instanceof Transaction) {
      return this.updateInTransaction(userId, permission, context, transaction);
    } else if (transaction instanceof WriteBatch) {
      return this.updateInBatch(userId, permission, context, transaction);
    } else {
      return this.updateOutTransaction(userId, permission, context);
    }
  }

  async updateInBatch(
    userId: UserId,
    permission: Permission | Permission[],
    context: Context,
    batch: WriteBatch,
  ): Promise<void> {
    const entities = Array.isArray(permission) ? permission : [permission];
    const db = this.firestore;
    for (let entity of entities) {
      const model = this.toPersistence(entity);
      const doc = db.collection(this.collection(context)).doc(userId.value);
      batch.set(doc, model, { merge: true });
    }
  }

  async updateInTransaction(
    userId: UserId,
    permission: Permission | Permission[],
    context: Context,
    transaction: Transaction,
  ): Promise<void> {
    const entities = Array.isArray(permission) ? permission : [permission];
    const db = this.firestore;
    for (let entity of entities) {
      const model = this.toPersistence(entity);
      const doc = db.collection(this.collection(context)).doc(userId.value);
      transaction.set(doc, model, { merge: true });
    }
  }

  async updateOutTransaction(
    userId: UserId,
    permission: Permission | Permission[],
    context: Context,
  ): Promise<void> {
    const entities = Array.isArray(permission) ? permission : [permission];
    const db = this.firestore;
    for (let entity of entities) {
      const model = this.toPersistence(entity);
      const doc = db.collection(this.collection(context)).doc(userId.value);
      await doc.set(model, { merge: true });
    }
  }

  // delete

  async delete(
    userId: UserId,
    context: Context,
    transaction: TransactionOrWriteBatch,
  ): Promise<void> {
    if (transaction instanceof Transaction) {
      return this.deleteInTransaction(userId, context, transaction);
    } else if (transaction instanceof WriteBatch) {
      return this.deleteInBatch(userId, context, transaction);
    } else {
      return this.deleteOutTransaction(userId, context);
    }
  }

  async deleteInBatch(
    userId: UserId,
    context: Context,
    batch: WriteBatch,
  ): Promise<void> {
    const db = this.firestore;
    const doc = db.collection(this.collection(context)).doc(userId.value);
    batch.delete(doc);
  }

  async deleteInTransaction(
    userId: UserId,
    context: Context,
    transaction: Transaction,
  ): Promise<void> {
    const db = this.firestore;
    const doc = db.collection(this.collection(context)).doc(userId.value);
    transaction.delete(doc);
  }

  async deleteOutTransaction(
    userId: UserId,
    context: Context,
  ): Promise<void> {
    const db = this.firestore;
    const doc = db.collection(this.collection(context)).doc(userId.value);
    await doc.delete();
  }


  // Fetch

  async fetch(
    userId: UserId,
    context: Context,
    transaction: TransactionOrWriteBatch,
  ): Promise<Permission | null> {
    if (transaction instanceof Transaction) {
      return this.fetchInTransaction(userId, context, transaction);
    }
    const db = this.firestore;
    const doc = db.collection(this.collection(context)).doc(userId.value);
    const snp = await doc.get();
    if (!snp.exists) {
      return null;
    }
    return this.toDomain(snp.data() as PermissionModel);
  }

  async fetchInTransaction(
    userId: UserId,
    context: Context,
    transaction: Transaction,
  ): Promise<Permission | null> {
    const db = this.firestore;
    const doc = db.collection(this.collection(context)).doc(userId.value);
    const snp = await transaction.get(doc);
    if (!snp.exists) {
      return null;
    }
    return this.toDomain(snp.data() as PermissionModel);
  }

  // MARK: Serialization

  toDomain(model: PermissionModel): Permission {
    return new Permission({
      role: model.role as RoleType,
      permissions: model.permissions as PermissionType[],
    });
  }

  toPersistence(model: Permission): PermissionModel {
    return {
      role: model.role,
      permissions: model.permissions as PermissionTypeUnion[]
    };
  }
}
