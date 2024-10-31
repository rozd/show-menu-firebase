import {
  Order,
  OrderId
} from "../../../../../../../src/app/modules/subscriptions/domain/entity/order.entity";
import {
  OrderMapper
} from "../../../../../../../src/app/modules/subscriptions/application/mapper/order.mapper";
import {
  AccountId
} from "../../../../../../../src/app/modules/accounts/domain/entity/account.entity";
import {
  UserId
} from "../../../../../../../src/app/modules/users/domain/entity/user.entity";
import {
  OrderProduct
} from "../../../../../../../src/app/modules/subscriptions/domain/vo/order-product.vo";
import {
  OrderDiscount
} from "../../../../../../../src/app/modules/subscriptions/domain/vo/order-discount.vo";
import {
  ShipmentInfo
} from "../../../../../../../src/app/modules/subscriptions/domain/vo/shipment-info.vo";
import {
  CustomerInfo
} from "../../../../../../../src/app/modules/subscriptions/domain/vo/customer-info.vo";
import {
  OrderStatus
} from "../../../../../../../src/app/modules/subscriptions/domain/vo/order-status.enum";
import {
  PaymentTransactionId
} from "../../../../../../../src/app/modules/subscriptions/domain/entity/payment-transaction.entity";
import {
  InvoiceId
} from "../../../../../../../src/app/modules/subscriptions/domain/entity/invoice.entity";
import {Timestamp} from "firebase-admin/firestore";
import {
  OrderModel
} from "../../../../../../../src/app/modules/subscriptions/infrastructure/model/order.model";
import {
  ShippingMethod
} from "../../../../../../../src/app/modules/subscriptions/domain/vo/shipping-method.enum";

describe("OrderMapper", () => {
  const orderMapper = new OrderMapper();

  it("should map Order entity to OrderModel", () => {
    const order = new Order({
      id: new OrderId("order-id"),
      createdAt: new Date("2023-01-01T00:00:00.000Z"),
      updatedAt: new Date("2023-01-02T00:00:00.000Z"),
      props: {
        accountId: new AccountId("account-id"),
        customerId: new UserId("customer-id"),
        lineItems: [new OrderProduct({
          sku: "sku",
          productId: "product-id",
          productName: {en: "product-name"},
          productPrice: { amount: 10, currency: { name: "USD", base: null, symbol: null, digits: null } },
          productDetails: {},
          quantity: 1,
        })],
        discounts: [new OrderDiscount({ discountId: "discount-id" })],
        shipment: new ShipmentInfo({ method: ShippingMethod.electronic, address: "address" }),
        customer: new CustomerInfo({ name: "customer", email: "customer@example.com", phone: "+1234", address: "address" }),
        status: OrderStatus.created,
        userData: null,
        transactions: [new PaymentTransactionId("transaction-id")],
        updates: [new PaymentTransactionId("update-id")],
        invoiceId: new InvoiceId("invoice-id")
      }
    });

    const orderModel = orderMapper.toPersistence(order);

    expect(orderModel).toEqual({
      id: "order-id",
      createdAt: Timestamp.fromDate(new Date("2023-01-01T00:00:00.000Z")),
      updatedAt: Timestamp.fromDate(new Date("2023-01-02T00:00:00.000Z")),
      accountId: "account-id",
      customerId: "customer-id",
      lineItems: [
        {
          sku: "sku",
          productId: "product-id",
          productName: {en: "product-name"},
          productPrice: { amount: 10, currency: { name: "USD", base: null, symbol: null, digits: null } },
          productDetails: {},
          quantity: 1,
        }
      ],
      discounts: [{ discountId: "discount-id" }],
      shipment: { method: "electronic", address: "address" },
      customer: { name: "customer", email: "customer@example.com", phone: "+1234", address: "address" },
      status: "created",
      userInfo: null,
      transactions: ["transaction-id"],
      paymentStatuses: ["update-id"],
      invoiceId: "invoice-id"
    });
  });

  it("should map OrderModel to Order entity", () => {
    const orderModel: OrderModel = {
      id: "order-id",
      createdAt: Timestamp.fromDate(new Date("2023-01-01T00:00:00.000Z")),
      updatedAt: Timestamp.fromDate(new Date("2023-01-02T00:00:00.000Z")),
      accountId: "account-id",
      customerId: "customer-id",
      lineItems: [
        {
          sku: "sku",
          productId: "product-id",
          productName: {en: "product-name"},
          productPrice: { amount: 10, currency: { name: "USD", base: null, symbol: null, digits: null } },
          productDetails: {},
          quantity: 1,
        }
      ],
      discounts: [
        { discountId: "discount-id" }
      ],
      shipment: {
        method: "electronic",
        address: "address"
      },
      customer: {
        name: "customer",
        email: "customer@example.com",
        phone: "+1234",
        address: "address"
      },
      status: "created",
      userInfo: {},
      transactions: ["transaction-id"],
      paymentStatuses: ["update-id"],
      invoiceId: "invoice-id"
    };

    const order = orderMapper.toDomain(orderModel);

    expect(order.id.value).toBe("order-id");
    expect(order.createdAt).toEqual(new Date("2023-01-01T00:00:00.000Z"));
    expect(order.updatedAt).toEqual(new Date("2023-01-02T00:00:00.000Z"));
    expect(order.props.accountId.value).toBe("account-id");
    expect(order.props.customerId.value).toBe("customer-id");
    expect(order.props.lineItems[0].productId.value).toBe("product-id");
    expect(order.props.lineItems[0].quantity).toBe(1);
    expect(order.props.discounts[0].discountId.value).toBe("discount-id");
    expect(order.props.shipment.method).toBe("electronic");
    expect(order.props.shipment.address).toBe("address");
    expect(order.props.customer.name).toBe("customer");
    expect(order.props.customer.email).toBe("customer@example.com");
    expect(order.props.status).toBe(OrderStatus.created);
    expect(order.props.userData).toEqual({});
    expect(order.props.transactions[0].value).toBe("transaction-id");
    expect(order.props.updates[0].value).toBe("update-id");
    expect(order.props.invoiceId?.value).toBe("invoice-id");
  });

  it("should handle null invoiceId when mapping Order entity to OrderModel", () => {
    const order = new Order({
      id: new OrderId("order-id"),
      createdAt: new Date("2023-01-01T00:00:00.000Z"),
      updatedAt: new Date("2023-01-02T00:00:00.000Z"),
      props: {
        accountId: new AccountId("account-id"),
        customerId: new UserId("customer-id"),
        lineItems: [new OrderProduct({
          sku: "sku",
          productId: "product-id",
          productName: {en: "product-name"},
          productPrice: { amount: 10, currency: { name: "USD", base: null, symbol: null, digits: null } },
          productDetails: {},
          quantity: 1,
        })],
        discounts: [new OrderDiscount({ discountId: "discount-id" })],
        shipment: new ShipmentInfo({ method: ShippingMethod.electronic, address: "address" }),
        customer: new CustomerInfo({ name: "customer", email: "customer@example.com", phone: "+1234", address: "address" }),
        status: OrderStatus.created,
        userData: {},
        transactions: [new PaymentTransactionId("transaction-id")],
        updates: [new PaymentTransactionId("update-id")],
        invoiceId: null
      }
    });

    const orderModel = orderMapper.toPersistence(order);

    expect(orderModel.invoiceId).toBeNull();
  });

  it("should handle null invoiceId when mapping OrderModel to Order entity", () => {
    const orderModel: OrderModel = {
      id: "order-id",
      createdAt: Timestamp.fromDate(new Date("2023-01-01T00:00:00.000Z")),
      updatedAt: Timestamp.fromDate(new Date("2023-01-02T00:00:00.000Z")),
      accountId: "account-id",
      customerId: "customer-id",
      lineItems: [
        {
          sku: "sku",
          productId: "product-id",
          productName: {en: "product-name"},
          productPrice: { amount: 10, currency: { name: "USD", base: null, symbol: null, digits: null } },
          productDetails: {},
          quantity: 1,
        }
      ],
      discounts: [{ discountId: "discount-id" }],
      shipment: { method: "electronic", address: "address" },
      customer: { name: "customer", email: "customer@example.com", phone: "+1234", address: "address" },
      status: "created",
      userInfo: null,
      transactions: ["transaction-id"],
      paymentStatuses: ["update-id"],
      invoiceId: null
    };

    const order = orderMapper.toDomain(orderModel);

    expect(order.props.invoiceId).toBeNull();
  });
});
