import {Mapper} from "../../../lib/ddd/mapper/mapper.interface";
import {ObjectLiteral} from "../../../lib/types/object-literal.type";
import {Entity} from "../../../lib/ddd/entity/entity";

export abstract class ExpressControllerBase<
  EntityT extends Entity<any>,
  Model extends ObjectLiteral,
  ResponseT = any
> {

  protected constructor(
    protected readonly mapper: Mapper<EntityT, Model, ResponseT>
  ) {}

}
