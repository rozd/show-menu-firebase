import {
  InvoiceMapper
} from "../../../../../../../src/app/modules/subscriptions/application/mapper/invoice.mapper";
import {
  Invoice,
  InvoiceId
} from "../../../../../../../src/app/modules/subscriptions/domain/entity/invoice.entity";
import {
  PaymentStatus
} from "../../../../../../../src/app/modules/subscriptions/domain/vo/payment-status.enum";
import {
  ShipmentInfo
} from "../../../../../../../src/app/modules/subscriptions/domain/vo/shipment-info.vo";
import {
  ShippingMethod
} from "../../../../../../../src/app/modules/subscriptions/domain/vo/shipping-method.enum";
import {Timestamp} from "firebase-admin/firestore";
import {
  InvoiceModel
} from "../../../../../../../src/app/modules/subscriptions/infrastructure/model/invoice.model";
import {
  UserId
} from "../../../../../../../src/app/modules/users/domain/entity/user.entity";
import {
  AccountId
} from "../../../../../../../src/app/modules/accounts/domain/entity/account.entity";
import {
  OrderId
} from "../../../../../../../src/app/modules/subscriptions/domain/entity/order.entity";
import {
  PaymentTransactionId
} from "../../../../../../../src/app/modules/subscriptions/domain/entity/payment-transaction.entity";
import {
  CustomerInfo
} from "../../../../../../../src/app/modules/subscriptions/domain/vo/customer-info.vo";
import {
  OrderProduct
} from "../../../../../../../src/app/modules/subscriptions/domain/vo/order-product.vo";
import {
  PaymentInfo
} from "../../../../../../../src/app/modules/subscriptions/domain/vo/payment-info.vo";

describe("InvoiceMapper", () => {
  const invoiceMapper = new InvoiceMapper();

  it("should map Invoice entity to InvoiceModel", () => {
    const invoice = new Invoice({
      id: new InvoiceId("invoice-id"),
      createdAt: new Date("2023-01-01T00:00:00.000Z"),
      updatedAt: new Date("2023-01-02T00:00:00.000Z"),
      props: {
        orderId: new OrderId("order-id"),
        accountId: new AccountId("account-id"),
        customerId: new UserId("customer-id"),
        transactionId: new PaymentTransactionId("transaction-id"),
        status: PaymentStatus.paid,
        issueDate: new Date("2023-01-03T00:00:00.000Z"),
        dueDate: new Date("2023-01-04T00:00:00.000Z"),
        orderDate: new Date("2023-01-05T00:00:00.000Z"),
        customer: new CustomerInfo({
          name: "customer",
          address: null,
          email: null,
          phone: null,
        }),
        paymentInfo: new PaymentInfo({
          date: new Date("2023-01-06T00:00:00.000Z"),
          currency: "USD",
          amount: 100,
          method: "credit-card",
          transactionId: "transaction-id",
        }),
        shipment: new ShipmentInfo({
          method: ShippingMethod.electronic,
          address: "address",
        }),
        lineItems: [
          new OrderProduct({
            sku: "sku-123",
            productId: "product-id",
            quantity: 1,
            productName: {en: "product"},
            productPrice: {
              amount: 100,
              currency: {
                name: "USD",
                base: null,
                digits: null,
                symbol: null,
              }
            }
          })
        ],
        discounts: [],
      },
    });

    const invoiceModel = invoiceMapper.toPersistence(invoice);

    expect(invoiceModel).toEqual({
      id: "invoice-id",
      createdAt: Timestamp.fromDate(new Date("2023-01-01T00:00:00.000Z")),
      updatedAt: Timestamp.fromDate(new Date("2023-01-02T00:00:00.000Z")),
      orderId: "order-id",
      accountId: "account-id",
      customerId: "customer-id",
      transactionId: "transaction-id",
      status: "paid",
      issueDate: Timestamp.fromDate(new Date("2023-01-03T00:00:00.000Z")),
      dueDate: Timestamp.fromDate(new Date("2023-01-04T00:00:00.000Z")),
      orderDate: Timestamp.fromDate(new Date("2023-01-05T00:00:00.000Z")),
      customer: {
        name: "customer",
        address: null,
        email: null,
        phone: null,
      },
      paymentInfo: {
        date: Timestamp.fromDate(new Date("2023-01-06T00:00:00.000Z")),
        currency: "USD",
        amount: 100,
        method: "credit-card",
        transactionId: "transaction-id",
      },
      shipmentMethod: "electronic",
      shipmentAddress: "address",
      lineItems: [
        {
          sku: "sku-123",
          productId: "product-id",
          quantity: 1,
          productName: {en: "product"},
          productPrice: {
            amount: 100,
            currency: {
              name: "USD",
              base: null,
              digits: null,
              symbol: null,
            }
          }
        }
      ],
      discounts: [],
    });
  });

  it("should map InvoiceModel to Invoice entity", () => {
    const invoiceModel: InvoiceModel = {
      id: "invoice-id",
      createdAt: Timestamp.fromDate(new Date("2023-01-01T00:00:00.000Z")),
      updatedAt: Timestamp.fromDate(new Date("2023-01-02T00:00:00.000Z")),
      orderId: "order-id",
      accountId: "account-id",
      customerId: "customer-id",
      transactionId: "transaction-id",
      status: "paid",
      issueDate: Timestamp.fromDate(new Date("2023-01-03T00:00:00.000Z")),
      dueDate: Timestamp.fromDate(new Date("2023-01-04T00:00:00.000Z")),
      orderDate: Timestamp.fromDate(new Date("2023-01-05T00:00:00.000Z")),
      customer: {
        name: "customer",
        address: null,
        email: null,
        phone: null,
      },
      paymentInfo: {
        date: Timestamp.fromDate(new Date("2023-01-06T00:00:00.000Z")),
        transactionId: "transaction-id",
        currency: "USD",
        method: "credit-card",
        amount: 100,
      },
      shipmentMethod: "electronic",
      shipmentAddress: "address",
      lineItems: [{
        sku: "sku-123",
        productId: "product-id",
        quantity: 1,
        productName: {en: "product"},
        productPrice: {
          amount: 100,
          currency: {
            name: "USD",
            base: null,
            digits: null,
            symbol: null,
          }
        }
      }],
      discounts: [],
    };

    const invoice = invoiceMapper.toDomain(invoiceModel);

    expect(invoice.id.value).toBe("invoice-id");
    expect(invoice.createdAt).toEqual(new Date("2023-01-01T00:00:00.000Z"));
    expect(invoice.updatedAt).toEqual(new Date("2023-01-02T00:00:00.000Z"));
    expect(invoice.props.orderId.value).toBe("order-id");
    expect(invoice.props.accountId.value).toBe("account-id");
    expect(invoice.props.customerId.value).toBe("customer-id");
    expect(invoice.props.transactionId?.value).toBe("transaction-id");
    expect(invoice.props.status).toBe(PaymentStatus.paid);
    expect(invoice.props.issueDate).toEqual(new Date("2023-01-03T00:00:00.000Z"));
    expect(invoice.props.dueDate).toEqual(new Date("2023-01-04T00:00:00.000Z"));
    expect(invoice.props.orderDate).toEqual(new Date("2023-01-05T00:00:00.000Z"));
    expect(invoice.props.customer).toEqual(
      new CustomerInfo({
        name: "customer",
        address: null,
        email: null,
        phone: null,
      })
    );
    expect(invoice.props.paymentInfo).toEqual(new PaymentInfo({
      date: new Date("2023-01-06T00:00:00.000Z"),
      transactionId: "transaction-id",
      currency: "USD",
      amount: 100,
      method: "credit-card",
    }));
    expect(invoice.props.shipment.method).toBe(ShippingMethod.electronic);
    expect(invoice.props.shipment.address).toBe("address");
    expect(invoice.props.lineItems).toEqual([
      new OrderProduct({
        sku: "sku-123",
        productId: "product-id",
        quantity: 1,
        productName: {en: "product"},
        productPrice: {
          amount: 100,
          currency: {
            name: "USD",
            base: null,
            digits: null,
            symbol: null,
          }
        }
      })
    ]);
    expect(invoice.props.discounts).toEqual([]);
  });

  it("should handle null paymentInfo when mapping Invoice entity to InvoiceModel", () => {
    const invoice = new Invoice({
      id: new InvoiceId("invoice-id"),
      createdAt: new Date("2023-01-01T00:00:00.000Z"),
      updatedAt: new Date("2023-01-02T00:00:00.000Z"),
      props: {
        orderId: new OrderId("order-id"),
        accountId: new AccountId("account-id"),
        customerId: new UserId("customer-id"),
        transactionId: new PaymentTransactionId("transaction-id"),
        status: PaymentStatus.paid,
        issueDate: new Date("2023-01-03T00:00:00.000Z"),
        dueDate: new Date("2023-01-04T00:00:00.000Z"),
        orderDate: new Date("2023-01-05T00:00:00.000Z"),
        customer: new CustomerInfo({
          name: "customer",
          address: null,
          email: null,
          phone: null,
        }),
        paymentInfo: null,
        shipment: new ShipmentInfo({
          method: ShippingMethod.electronic,
          address: "address",
        }),
        lineItems: [
          new OrderProduct({
            sku: "sku-123",
            productId: "product-id",
            quantity: 1,
            productName: {en: "product"},
            productPrice: {
              amount: 100,
              currency: {
                name: "USD",
                base: null,
                digits: null,
                symbol: null,
              }
            }
          })
        ],
        discounts: [],
      },
    });

    const invoiceModel = invoiceMapper.toPersistence(invoice);

    expect(invoiceModel.paymentInfo).toBeNull();
  });

  it("should handle null paymentInfo when mapping InvoiceModel to Invoice entity", () => {
    const invoiceModel: InvoiceModel = {
      id: "invoice-id",
      createdAt: Timestamp.fromDate(new Date("2023-01-01T00:00:00.000Z")),
      updatedAt: Timestamp.fromDate(new Date("2023-01-02T00:00:00.000Z")),
      orderId: "order-id",
      accountId: "account-id",
      customerId: "customer-id",
      transactionId: "transaction-id",
      status: "paid",
      issueDate: Timestamp.fromDate(new Date("2023-01-03T00:00:00.000Z")),
      dueDate: Timestamp.fromDate(new Date("2023-01-04T00:00:00.000Z")),
      orderDate: Timestamp.fromDate(new Date("2023-01-05T00:00:00.000Z")),
      customer: {
        name: "customer",
        address: null,
        email: null,
        phone: null,
      },
      paymentInfo: null,
      shipmentMethod: "electronic",
      shipmentAddress: "address",
      lineItems: [
        {
          sku: "sku-123",
          productId: "product-id",
          quantity: 1,
          productName: {en: "product"},
          productPrice: {
            amount: 100,
            currency: {
              name: "USD",
              base: null,
              digits: null,
              symbol: null,
            }
          }
        }
      ],
      discounts: [],
    };

    const invoice = invoiceMapper.toDomain(invoiceModel);

    expect(invoice.props.paymentInfo).toBeNull();
  });
});
