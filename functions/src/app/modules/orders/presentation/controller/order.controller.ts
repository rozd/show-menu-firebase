import {
  ExpressControllerBase
} from "../../../../core/express/express.controller.base";
import {Order} from "../../../purchases/domain/entity/order.entity";
import {
  OrderModel
} from "../../../purchases/infrastructure/model/order.model";

export class OrderController extends ExpressControllerBase<Order, OrderModel> {



}
