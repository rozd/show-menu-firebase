import {Mapper} from "../../../../../lib/ddd/mapper/mapper.interface";
import {Order, OrderId} from "../../domain/entity/order.entity";
import {OrderModel} from "../../infrastructure/model/order.model";
import {Timestamp} from "firebase-admin/firestore";
import {OrderProduct} from "../../domain/vo/order-product.vo";
import {OrderDiscount} from "../../domain/vo/order-discount.vo";

export class OrderMapper implements Mapper<Order, OrderModel> {

  toPersistence(entity: Order): OrderModel {
    return {
      id: entity.id.value,
      createdAt: Timestamp.fromDate(entity.createdAt),
      updatedAt: Timestamp.fromDate(entity.updatedAt),
      customerId: entity.props.customerId,
      accountId: entity.props.accountId,
      products: entity.props.products.map(product => product.toObject()),
      discounts: entity.props.discounts.map(discount => discount.toObject()),
      status: entity.props.status,
      paymentStatus: entity.props.paymentStatus,
      userInfo: entity.props.userInfo
    };
  }

  toDomain(model: OrderModel): Order {
    return new Order({
      id: new OrderId(model.id),
      createdAt: model.createdAt.toDate(),
      updatedAt: model.updatedAt.toDate(),
      props: {
        customerId: model.customerId,
        accountId: model.accountId,
        products: model.products.map(props => new OrderProduct(props)),
        discounts: model.discounts.map(props => new OrderDiscount(props)),
        status: model.status,
        paymentStatus: model.paymentStatus,
        userInfo: model.userInfo
      }
    });
  }

  toResponse(entity: Order): any {
    throw new Error("Method not implemented.");
  }

}
