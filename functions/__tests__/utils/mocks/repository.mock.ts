import {Entity, EntityId} from "../../../src/lib/ddd/entity/entity";
import {ObjectLiteral} from "../../../src/lib/types/object-literal.type";
import {
  Paginated,
  PaginatedQueryParams,
  RepositoryBase
} from "../../../src/lib/ddd/repository/repository.base";

export interface RepositoryMockFunctions {
  ids?: jest.Mock;
  insert?: jest.Mock;
  update?: jest.Mock;
  delete?: jest.Mock;
  fetch?: jest.Mock;
  fetchAll?: jest.Mock;
  fetchAllPaginated?: jest.Mock;
  findByField?: jest.Mock;
  insertInTransaction?: jest.Mock;
  updateInTransaction?: jest.Mock;
  deleteInTransaction?: jest.Mock;
}

export class RepositoryMock<
  EntityT extends Entity<any>,
  Model extends ObjectLiteral,
  Context,
> implements RepositoryBase<EntityT, Context, any> {

  constructor(
    private readonly functions: RepositoryMockFunctions
  ) {
  }

  ids(context: Context): Promise<EntityId[]> {
    return this.functions.ids?.(context) ?? Promise.reject("Not implemented");
  }

  insert(entity: EntityT | EntityT[], context: Context): Promise<void> {
    return this.functions.insert?.(entity, context) ?? Promise.reject("Not implemented");
  }
  update(entity: EntityT | EntityT[], context: Context): Promise<void> {
    return this.functions.update?.(entity, context) ?? Promise.reject("Not implemented");
  }
  delete(entity: EntityT, context: Context): Promise<boolean> {
    return this.functions.delete?.(entity, context) ?? Promise.reject("Not implemented");
  }
  fetch(id: EntityId, context: Context): Promise<EntityT> {
    return this.functions.fetch?.(id, context) ?? Promise.reject("Not implemented");
  }
  fetchAll(context: Context): Promise<EntityT[]> {
    return this.functions.fetchAll?.(context) ?? Promise.reject("Not implemented");
  }
  fetchAllPaginated(params: PaginatedQueryParams, context: Context): Promise<Paginated<EntityT>> {
    return this.functions.fetchAllPaginated?.(params, context) ?? Promise.reject("Not implemented");
  }
  findByField(field: string, operator: string, value: any, context: Context): Promise<EntityT[]> {
    return this.functions.findByField?.(field, value, context) ?? Promise.reject("Not implemented");
  }
  insertInTransaction(entity: EntityT | EntityT[], context: Context, transaction: any) {
    return this.functions.insertInTransaction?.(entity, context, transaction) ?? Promise.reject("Not implemented");
  }
  updateInTransaction(entity: EntityT, context: Context, transaction: any) {
    return this.functions.updateInTransaction?.(entity, context, transaction) ?? Promise.reject("Not implemented");
  }
  deleteInTransaction(entity: EntityT, context: Context, transaction: any) {
    return this.functions.deleteInTransaction?.(entity, context, transaction) ?? Promise.reject("Not implemented");
  }

}
