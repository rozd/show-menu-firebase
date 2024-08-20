import {Mapper} from "../../../../../lib/ddd/mapper/mapper.interface";
import {InvoiceModel} from "../../infrastructure/model/invoice.model";
import {Invoice, InvoiceId} from "../../domain/entity/invoice.entity";
import {Timestamp} from "firebase-admin/firestore";
import {
  InvoiceStatus,
  InvoiceStatusUnion
} from "../../domain/vo/invoice-status.enum";
import {OrderProduct} from "../../domain/vo/order-product.vo";
import {OrderDiscount} from "../../domain/vo/order-discount.vo";
import {CustomerInfo} from "../../domain/vo/customer-info.vo";
import {PaymentInfo} from "../../domain/vo/payment-info.vo";
import {OrderId} from "../../domain/entity/order.entity";
import {AccountId} from "../../../accounts/domain/entity/account.entity";
import {UserId} from "../../../users/domain/entity/user.entity";
import {
  PaymentTransactionId
} from "../../domain/entity/payment-transaction.entity";
import {ShipmentInfo} from "../../domain/vo/shipment-info.vo";
import {ShippingMethod} from "../../domain/vo/shipping-method.enum";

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
      status: entity.props.status as InvoiceStatusUnion,
      issueDate: Timestamp.fromDate(entity.props.issueDate),
      dueDate: entity.props.dueDate ?
        Timestamp.fromDate(entity.props.dueDate)
        : null,
      orderDate: Timestamp.fromDate(entity.props.orderDate),
      customerName: entity.props.customer.name,
      customerEmail: entity.props.customer.email,
      customerPhone: entity.props.customer.phone,
      customerAddress: entity.props.customer.address,
      paymentMethod: entity.props.paymentInfo?.method ?? null,
      paymentDate: entity.props.paymentInfo ?
        Timestamp.fromDate(entity.props.paymentInfo.date)
        : null,
      paymentAmount: entity.props.paymentInfo?.amount ?? null,
      paymentCurrency: entity.props.paymentInfo?.currency ?? null,
      paymentTransactionId: entity.props.paymentInfo?.transactionId?.value ?? null,
      shipmentMethod: entity.props.shipment.method,
      shipmentAddress: entity.props.shipment.address,
      lineItems: entity.props.lineItems.map(item => item.toObject()),
      discounts: entity.props.discounts.map(discount => discount.toObject()),
    };
  }

  toDomain(model: InvoiceModel): Invoice {
    return new Invoice({
      id: new InvoiceId(model.id),
      props: {
        orderId: new OrderId(model.orderId),
        accountId: new AccountId(model.accountId),
        customerId: new UserId(model.customerId),
        transactionId: model.transactionId
          ? new PaymentTransactionId(model.transactionId)
          : null,
        status: model.status as InvoiceStatus,
        issueDate: model.issueDate.toDate(),
        dueDate: model.dueDate?.toDate() ?? null,
        orderDate: model.orderDate.toDate(),
        customer: new CustomerInfo({
          name: model.customerName,
          email: model.customerEmail,
          phone: model.customerPhone,
          address: model.customerAddress,
        }),
        paymentInfo: PaymentInfo.maybeFrom({
          method: model.paymentMethod ?? undefined,
          date: model.paymentDate?.toDate() ?? undefined,
          amount: model.paymentAmount ?? undefined,
          currency: model.paymentCurrency ?? undefined,
          transactionId: model.paymentTransactionId ?? undefined,
        }),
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
