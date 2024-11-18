import {
  FirestoreRepositoryBase
} from "../../../../../core/firestore/firestore.repository.base";
import {Order} from "../../../domain/entity/order.entity";
import {OrderModel} from "../../model/order.model";
import {OrderRepository} from "../order.repository";
import {AccountId} from "../../../../accounts/domain/entity/account.entity";

export class FirestoreOrderRepository
  extends FirestoreRepositoryBase<Order, OrderModel, AccountId>
  implements OrderRepository
{
  collection(accountId: AccountId): string {
    return `accounts/${accountId.value}/orders`;
  }

}
