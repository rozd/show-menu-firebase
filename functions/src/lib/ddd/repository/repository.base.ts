import {EntityId} from "../entity/entity";
import {Enrich} from "../mapper/mapper.interface";

export interface RepositoryBase<
  Entity,
  Context,
  Transaction = any,
  Enrichment = any,
> {

  ids(context: Context): Promise<EntityId[]>;

  insert(
    entity: Entity | Entity[],
    context: Context,
    transaction: Transaction,
  ): Promise<void>;

  update(
    entity: Entity | Entity[],
    context: Context,
    transaction: Transaction,
  ): Promise<void>;

  delete(
    entity: Entity,
    context: Context,
    transaction: Transaction,
  ): Promise<void>;

  fetch(
    id: EntityId,
    context: Context,
    transaction: Transaction,
    enrich?: Enrich<Enrichment>,
  ): Promise<Entity | null>;

  fetchAll(
    context: Context,
    enrich?: Enrich<Enrichment>,
  ): Promise<Entity[]>;

  fetchAllPaginated(
    params: PaginatedQueryParams,
    context: Context,
  ): Promise<Paginated<Entity>>;

  findByField(
    field: string,
    operator: string,
    value: any,
    context: Context,
    enrich?: Enrich<Enrichment>,
  ): Promise<Entity[]>;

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

