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

export class InvoiceMapper implements Mapper<Invoice, InvoiceModel> {
  toPersistence(entity: Invoice): InvoiceModel {
    return {
      id: entity.id.value,
      createdAt: Timestamp.fromDate(entity.createdAt),
      updatedAt: Timestamp.fromDate(entity.updatedAt),
      orderId: entity.props.orderId,
      accountId: entity.props.accountId,
      customerId: entity.props.customerId,
      transactionId: entity.props.transactionId ?? null,
      status: entity.props.status as PaymentStatusUnion,
      issueDate: Timestamp.fromDate(entity.props.issueDate),
      dueDate: entity.props.dueDate ?
        Timestamp.fromDate(entity.props.dueDate)
        : null,
      orderDate: Timestamp.fromDate(entity.props.orderDate),
      customer: entity.props.customer,
      paymentInfo: entity.props.paymentInfo ? {
        ...entity.props.paymentInfo,
        date: Timestamp.fromDate(entity.props.paymentInfo.date),
      } : null,
      shipmentMethod: entity.props.shipment.method as ShippingMethodUnion,
      shipmentAddress: entity.props.shipment.address,
      lineItems: entity.props.lineItems,
      discounts: entity.props.discounts,
    };
  }

  toDomain(model: InvoiceModel): Invoice {
    return new Invoice({
      id: new InvoiceId(model.id),
      createdAt: model.createdAt.toDate(),
      updatedAt: model.updatedAt.toDate(),
      props: {
        orderId: model.orderId,
        accountId: model.accountId,
        customerId: model.customerId,
        transactionId: model.transactionId,
        status: PaymentStatus[model.status],
        issueDate: model.issueDate.toDate(),
        dueDate: model.dueDate?.toDate() ?? null,
        orderDate: model.orderDate.toDate(),
        customer: model.customer,
        paymentInfo: model.paymentInfo
          ? {
            ...model.paymentInfo,
            date: model.paymentInfo.date.toDate(),
          }
          : null,
        shipment: new ShipmentInfo({
          method: ShippingMethod[model.shipmentMethod],
          address: model.shipmentAddress,
        }),
        lineItems: model.lineItems,
        discounts: model.discounts,
      }
    });
  }

  toResponse(entity: Invoice) {
    throw new Error("Method not implemented.");
  }

}
