import {Mapper} from "../../../lib/ddd/mapper/mapper.interface";
import {AggregateRoot} from "../../../lib/ddd/entity/aggregate-root";
import {ObjectLiteral} from "../../../lib/types/object-literal.type";

export abstract class ExpressControllerBase<
  EntityT extends AggregateRoot<any, any>,
  Model extends ObjectLiteral,
  ResponseT = any
> {

  protected constructor(
    protected readonly mapper: Mapper<EntityT, Model, ResponseT>
  ) {}

}
