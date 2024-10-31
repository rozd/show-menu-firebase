import {
  PaymentTransactionMapper
} from "../../../../../../../src/app/modules/subscriptions/application/mapper/payment-transaction.mapper";
import {
  PaymentTransaction,
  PaymentTransactionId
} from "../../../../../../../src/app/modules/subscriptions/domain/entity/payment-transaction.entity";
import {
  PaymentStatus
} from "../../../../../../../src/app/modules/subscriptions/domain/vo/payment-status.enum";
import {
  OrderId
} from "../../../../../../../src/app/modules/subscriptions/domain/entity/order.entity";
import {
  AccountId
} from "../../../../../../../src/app/modules/accounts/domain/entity/account.entity";
import {
  UserId
} from "../../../../../../../src/app/modules/users/domain/entity/user.entity";
import {
  PaymentProcessor
} from "../../../../../../../src/app/modules/subscriptions/domain/vo/payment-processor.enum";
import {Timestamp} from "firebase-admin/firestore";
import {
  PaymentTransactionModel
} from "../../../../../../../src/app/modules/subscriptions/infrastructure/model/payment-transaction.model";

describe("PaymentTransactionMapper", () => {
  const paymentTransactionMapper = new PaymentTransactionMapper();

  it("should map PaymentTransaction entity to PaymentTransactionModel", () => {
    const paymentTransaction = new PaymentTransaction({
      id: new PaymentTransactionId("payment-transaction-id"),
      createdAt: new Date("2023-01-01T00:00:00.000Z"),
      updatedAt: new Date("2023-01-02T00:00:00.000Z"),
      props: {
        status: PaymentStatus.paid,
        orderId: new OrderId("order-id"),
        accountId: new AccountId("account-id"),
        customerId: new UserId("customer-id"),
        origin: { source: "test" },
        originTransactionId: "transaction-id",
        originTransactionDate: new Date("2023-01-03T00:00:00.000Z"),
        processor: PaymentProcessor.liqpay,
        paymentAmount: 100,
        paymentCurrency: "USD",
        paymentPageURL: "https://example.com",
        failureCode: null,
        failureMessage: null,
      },
    });

    const paymentTransactionModel = paymentTransactionMapper.toPersistence(paymentTransaction);

    expect(paymentTransactionModel).toEqual({
      id: "payment-transaction-id",
      status: "paid",
      orderId: "order-id",
      accountId: "account-id",
      customerId: "customer-id",
      origin: JSON.stringify({ source: "test" }),
      originTransactionId: "transaction-id",
      originTransactionDate: Timestamp.fromDate(new Date("2023-01-03T00:00:00.000Z")),
      processor: "liqpay",
      paymentAmount: 100,
      paymentCurrency: "USD",
      paymentPageURL: "https://example.com",
      failureCode: null,
      failureMessage: null,
      createdAt: Timestamp.fromDate(new Date("2023-01-01T00:00:00.000Z")),
      updatedAt: Timestamp.fromDate(new Date("2023-01-02T00:00:00.000Z")),
    });
  });

  it("should map PaymentTransactionModel to PaymentTransaction entity", () => {
    const paymentTransactionModel: PaymentTransactionModel = {
      id: "payment-transaction-id",
      status: "paid",
      orderId: "order-id",
      accountId: "account-id",
      customerId: "customer-id",
      origin: JSON.stringify({ source: "test" }),
      originTransactionId: "transaction-id",
      originTransactionDate: Timestamp.fromDate(new Date("2023-01-03T00:00:00.000Z")),
      processor: "liqpay",
      paymentAmount: 100,
      paymentCurrency: "USD",
      paymentPageURL: "https://example.com",
      failureCode: null,
      failureMessage: null,
      createdAt: Timestamp.fromDate(new Date("2023-01-01T00:00:00.000Z")),
      updatedAt: Timestamp.fromDate(new Date("2023-01-02T00:00:00.000Z")),
    };

    const paymentTransaction = paymentTransactionMapper.toDomain(paymentTransactionModel);

    expect(paymentTransaction.id.value).toBe("payment-transaction-id");
    expect(paymentTransaction.createdAt).toEqual(new Date("2023-01-01T00:00:00.000Z"));
    expect(paymentTransaction.updatedAt).toEqual(new Date("2023-01-02T00:00:00.000Z"));
    expect(paymentTransaction.props.status).toBe(PaymentStatus.paid);
    expect(paymentTransaction.props.orderId.value).toBe("order-id");
    expect(paymentTransaction.props.accountId.value).toBe("account-id");
    expect(paymentTransaction.props.customerId.value).toBe("customer-id");
    expect(paymentTransaction.props.origin).toEqual({ source: "test" });
    expect(paymentTransaction.props.originTransactionId).toBe("transaction-id");
    expect(paymentTransaction.props.originTransactionDate).toEqual(new Date("2023-01-03T00:00:00.000Z"));
    expect(paymentTransaction.props.processor).toBe(PaymentProcessor.liqpay);
    expect(paymentTransaction.props.paymentAmount).toBe(100);
    expect(paymentTransaction.props.paymentCurrency).toBe("USD");
    expect(paymentTransaction.props.paymentPageURL).toBe("https://example.com");
    expect(paymentTransaction.props.failureCode).toBeNull();
    expect(paymentTransaction.props.failureMessage).toBeNull();
  });

  it("should handle null failureCode and failureMessage when mapping PaymentTransaction entity to PaymentTransactionModel", () => {
    const paymentTransaction = new PaymentTransaction({
      id: new PaymentTransactionId("payment-transaction-id"),
      createdAt: new Date("2023-01-01T00:00:00.000Z"),
      updatedAt: new Date("2023-01-02T00:00:00.000Z"),
      props: {
        status: PaymentStatus.paid,
        orderId: new OrderId("order-id"),
        accountId: new AccountId("account-id"),
        customerId: new UserId("customer-id"),
        origin: { source: "test" },
        originTransactionId: "transaction-id",
        originTransactionDate: new Date("2023-01-03T00:00:00.000Z"),
        processor: PaymentProcessor.liqpay,
        paymentAmount: 100,
        paymentCurrency: "USD",
        paymentPageURL: "https://example.com",
        failureCode: null,
        failureMessage: null,
      },
    });

    const paymentTransactionModel = paymentTransactionMapper.toPersistence(paymentTransaction);

    expect(paymentTransactionModel.failureCode).toBeNull();
    expect(paymentTransactionModel.failureMessage).toBeNull();
  });

  it("should handle null failureCode and failureMessage when mapping PaymentTransactionModel to PaymentTransaction entity", () => {
    const paymentTransactionModel: PaymentTransactionModel = {
      id: "payment-transaction-id",
      status: "paid",
      orderId: "order-id",
      accountId: "account-id",
      customerId: "customer-id",
      origin: JSON.stringify({ source: "test" }),
      originTransactionId: "transaction-id",
      originTransactionDate: Timestamp.fromDate(new Date("2023-01-03T00:00:00.000Z")),
      processor: "liqpay",
      paymentAmount: 100,
      paymentCurrency: "USD",
      paymentPageURL: "https://example.com",
      failureCode: null,
      failureMessage: null,
      createdAt: Timestamp.fromDate(new Date("2023-01-01T00:00:00.000Z")),
      updatedAt: Timestamp.fromDate(new Date("2023-01-02T00:00:00.000Z")),
    };

    const paymentTransaction = paymentTransactionMapper.toDomain(paymentTransactionModel);

    expect(paymentTransaction.props.failureCode).toBeNull();
    expect(paymentTransaction.props.failureMessage).toBeNull();
  });
});
