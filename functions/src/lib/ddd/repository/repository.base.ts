import {EntityId} from "../entity/entity";

export interface RepositoryBase<Entity, Transaction = any> {
  insert(entity: Entity | Entity[]): Promise<void>;
  update(entity: Entity): Promise<void>;
  delete(entity: Entity): Promise<boolean>;
  fetch(id: EntityId): Promise<Entity | null>;
  fetchAll(): Promise<Entity[]>;
  fetchAllPaginated(params: PaginatedQueryParams): Promise<Paginated<Entity>>;
  findByField(field: string, value: any): Promise<Entity[]>;

  insertInTransaction(entity: Entity | Entity[], transaction: Transaction): Transaction;
  updateInTransaction(entity: Entity, transaction: Transaction): Transaction;
  deleteInTransaction(entity: Entity, transaction: Transaction): Transaction;
}

export class Paginated<T> {
  readonly count: number;
  readonly limit: number;
  readonly page: number;
  readonly data: readonly T[];

  constructor(props: Paginated<T>) {
    this.count = props.count;
    this.limit = props.limit;
    this.page = props.page;
    this.data = props.data;
  }
}

export type PaginatedQueryParams = {
  limit: number;
  page: number;
  offset: number;
  orderBy: OrderBy;
};

export type OrderBy = { field: string | true; param: "asc" | "desc" };

