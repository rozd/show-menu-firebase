import {Entity} from "../entity/entity";

export type Enrich<T> = (prop: T) => any;

export interface Mapper<
  DomainEntity extends Entity<any>,
  PersistentModel,
  Response = any,
  Enrichment = any
> {
  toPersistence(entity: DomainEntity): PersistentModel;
  toDomain(model: PersistentModel, enrich?: Enrich<Enrichment>): DomainEntity;
  toResponse(entity: DomainEntity): Response;
}
