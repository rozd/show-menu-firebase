import {
  ExpressControllerBase
} from "../../../../core/express/express.controller.base";
import {Order} from "../../../subscriptions/domain/entity/order.entity";
import {
  OrderModel
} from "../../../subscriptions/infrastructure/model/order.model";

export class OrderController extends ExpressControllerBase<Order, OrderModel> {



}
