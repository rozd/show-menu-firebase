import {Mapper} from "../../../../../lib/ddd/mapper/mapper.interface";
import {InvoiceModel} from "../../infrastructure/model/invoice.model";
import {Invoice, InvoiceId} from "../../domain/entity/invoice.entity";
import {Timestamp} from "firebase-admin/firestore";
import {ShipmentInfo} from "../../domain/vo/shipment-info.vo";
import {
  ShippingMethod,
  ShippingMethodUnion
} from "../../domain/vo/shipping-method.enum";
import {
  PaymentStatus,
  PaymentStatusUnion
} from "../../domain/vo/payment-status.enum";
import {UserId} from "../../../users/domain/entity/user.entity";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {OrderId} from "../../domain/entity/order.entity";
import {PaymentInfo} from "../../domain/vo/payment-info.vo";
import {CustomerInfo} from "../../domain/vo/customer-info.vo";
import {
  PaymentTransactionId
} from "../../domain/entity/payment-transaction.entity";
import {OrderDiscount} from "../../domain/vo/order-discount.vo";
import {OrderProduct} from "../../domain/vo/order-product.vo";

export class InvoiceMapper implements Mapper<Invoice, InvoiceModel> {
  toPersistence(entity: Invoice): InvoiceModel {
    return {
      id: entity.id.value,
      createdAt: Timestamp.fromDate(entity.createdAt),
      updatedAt: Timestamp.fromDate(entity.updatedAt),
      orderId: entity.props.orderId.value,
      accountId: entity.props.accountId.value,
      customerId: entity.props.customerId.value,
      transactionId: entity.props.transactionId?.value ?? null,
      status: entity.props.status as PaymentStatusUnion,
      issueDate: Timestamp.fromDate(entity.props.issueDate),
      dueDate: entity.props.dueDate ?
        Timestamp.fromDate(entity.props.dueDate)
        : null,
      orderDate: Timestamp.fromDate(entity.props.orderDate),
      customer: entity.props.customer.toObject(),
      paymentInfo: entity.props.paymentInfo ? {
        ...entity.props.paymentInfo.toObject(),
        date: Timestamp.fromDate(entity.props.paymentInfo.date),
      } : null,
      shipmentMethod: entity.props.shipment.method as ShippingMethodUnion,
      shipmentAddress: entity.props.shipment.address,
      lineItems: entity.props.lineItems.map(item => item.toObject()),
      discounts: entity.props.discounts.map(discount => discount.toObject()),
    };
  }

  toDomain(model: InvoiceModel): Invoice {
    return new Invoice({
      id: new InvoiceId(model.id),
      createdAt: model.createdAt.toDate(),
      updatedAt: model.updatedAt.toDate(),
      props: {
        orderId: new OrderId(model.orderId),
        accountId: new AccountId(model.accountId),
        customerId: new UserId(model.customerId),
        transactionId: model.transactionId
          ? new PaymentTransactionId(model.transactionId)
          : null,
        status: PaymentStatus[model.status],
        issueDate: model.issueDate.toDate(),
        dueDate: model.dueDate?.toDate() ?? null,
        orderDate: model.orderDate.toDate(),
        customer: new CustomerInfo(model.customer),
        paymentInfo: model.paymentInfo
          ? new PaymentInfo({
            ...model.paymentInfo,
            date: model.paymentInfo.date.toDate(),
          })
          : null,
        shipment: new ShipmentInfo({
          method: ShippingMethod[model.shipmentMethod],
          address: model.shipmentAddress,
        }),
        lineItems: model.lineItems.map(item => new OrderProduct(item)),
        discounts: model.discounts.map(discount => new OrderDiscount(discount)),
      }
    });
  }

  toResponse(entity: Invoice) {
    throw new Error("Method not implemented.");
  }

}
