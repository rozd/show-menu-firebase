import {Entity} from "../entity/entity";

export interface Mapper<
  DomainEntity extends Entity<any>,
  PersistentModel,
  Response = any,
> {
  toPersistence(entity: DomainEntity): PersistentModel;
  toDomain(record: PersistentModel): DomainEntity;
  toResponse(entity: DomainEntity): Response;
}
