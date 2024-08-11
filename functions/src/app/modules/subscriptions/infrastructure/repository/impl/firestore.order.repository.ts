import {
  FirestoreRepositoryBase
} from "../../../../../core/firestore/firestore.repository.base";
import {Order} from "../../../domain/entity/order.entity";
import {OrderModel} from "../../model/order.model";
import {OrderRepository} from "../order.repository";

export class FirestoreOrderRepository
  extends FirestoreRepositoryBase<Order, OrderModel>
  implements OrderRepository
{
  get collection(): string {
    return "orders";
  }

}
