import {Price} from "../vo/price.vo";
import {EntityId} from "../../../../../lib/ddd/entity/entity";

export interface TransactionProps {
  price: Price;
  productId: EntityId;
}
