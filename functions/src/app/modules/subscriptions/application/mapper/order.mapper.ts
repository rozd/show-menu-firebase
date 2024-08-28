import {Mapper} from "../../../../../lib/ddd/mapper/mapper.interface";
import {Order, OrderId} from "../../domain/entity/order.entity";
import {OrderModel} from "../../infrastructure/model/order.model";
import {Timestamp} from "firebase-admin/firestore";
import {OrderProduct} from "../../domain/vo/order-product.vo";
import {OrderDiscount} from "../../domain/vo/order-discount.vo";
import {
  PaymentTransactionId
} from "../../domain/entity/payment-transaction.entity";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {UserId} from "../../../users/domain/entity/user.entity";
import {ShipmentInfo} from "../../domain/vo/shipment-info.vo";
import {CustomerInfo} from "../../domain/vo/customer-info.vo";
import {InvoiceId} from "../../domain/entity/invoice.entity";
import {OrderStatus, OrderStatusUnion} from "../../domain/vo/order-status.enum";
import {
  PlanOrderProduct,
  PlanOrderProductProps
} from "../../domain/vo/plan-order-product.vo";

export class OrderMapper implements Mapper<Order, OrderModel> {

  toPersistence(entity: Order): OrderModel {
    return {
      id: entity.id.value,
      createdAt: Timestamp.fromDate(entity.createdAt),
      updatedAt: Timestamp.fromDate(entity.updatedAt),
      accountId: entity.props.accountId.value,
      customerId: entity.props.customerId.value,
      lineItems: entity.props.lineItems.map(product => product.toObject()),
      discounts: entity.props.discounts.map(discount => discount.toObject()),
      shipment: entity.props.shipment.toObject(),
      customer: entity.props.customer.toObject(),
      status: entity.props.status as OrderStatusUnion,
      userInfo: entity.props.userData,
      transactions: entity.props.transactions.map(transaction => transaction.value),
      paymentStatuses: entity.props.updates.map(status => status.value),
      invoiceId: entity.props.invoiceId?.value || null
    };
  }

  toDomain(model: OrderModel): Order {
    return new Order({
      id: new OrderId(model.id),
      createdAt: model.createdAt.toDate(),
      updatedAt: model.updatedAt.toDate(),
      props: {
        accountId: new AccountId(model.accountId),
        customerId: new UserId(model.customerId),
        lineItems: model.lineItems.map(props => props.hasOwnProperty("duration")
          ? new PlanOrderProduct(props as PlanOrderProductProps)
          : new OrderProduct(props)),
        discounts: model.discounts.map(props => new OrderDiscount(props)),
        shipment: new ShipmentInfo(model.shipment),
        customer: new CustomerInfo(model.customer),
        status: OrderStatus[model.status],
        userData: model.userInfo,
        transactions: model.transactions.map(value => new PaymentTransactionId(value)),
        updates: model.paymentStatuses.map(value => new PaymentTransactionId(value)),
        invoiceId: model.invoiceId ? new InvoiceId(model.invoiceId) : null
      }
    });
  }

  toResponse(entity: Order): any {
    throw new Error("Method not implemented.");
  }

}
