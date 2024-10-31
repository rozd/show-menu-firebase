import {
  PaymentStatusUpdateMapper
} from "../../../../../../../src/app/modules/subscriptions/application/mapper/payment-status-update.mapper";
import {
  PaymentStatusUpdate,
  PaymentStatusUpdateId
} from "../../../../../../../src/app/modules/subscriptions/domain/entity/payment-status-update.entity";
import {
  InvoiceId
} from "../../../../../../../src/app/modules/subscriptions/domain/entity/invoice.entity";
import {
  PaymentStatus
} from "../../../../../../../src/app/modules/subscriptions/domain/vo/payment-status.enum";
import {
  PaymentProcessor
} from "../../../../../../../src/app/modules/subscriptions/domain/vo/payment-processor.enum";
import {Timestamp} from "firebase-admin/firestore";
import {
  PaymentStatusUpdateModel
} from "../../../../../../../src/app/modules/subscriptions/infrastructure/model/payment-status-update.model";

describe("PaymentStatusUpdateMapper", () => {
  const paymentStatusUpdateMapper = new PaymentStatusUpdateMapper();

  it("should map PaymentStatusUpdate entity to PaymentStatusUpdateModel", () => {
    const paymentStatusUpdate = new PaymentStatusUpdate({
      id: new PaymentStatusUpdateId("payment-status-update-id"),
      createdAt: new Date("2023-01-01T00:00:00.000Z"),
      updatedAt: new Date("2023-01-02T00:00:00.000Z"),
      props: {
        invoiceId: new InvoiceId("invoice-id"),
        status: PaymentStatus.paid,
        origin: { source: "test" },
        originTransactionId: "transaction-id",
        originTransactionDate: new Date("2023-01-03T00:00:00.000Z"),
        processor: PaymentProcessor.liqpay,
        paymentMethod: "credit_card",
        paymentAmount: 100,
        paymentCurrency: "USD",
        failureCode: null,
        failureMessage: null,
      },
    });

    const paymentStatusUpdateModel = paymentStatusUpdateMapper.toPersistence(paymentStatusUpdate);

    expect(paymentStatusUpdateModel).toEqual({
      id: "payment-status-update-id",
      createdAt: Timestamp.fromDate(new Date("2023-01-01T00:00:00.000Z")),
      updatedAt: Timestamp.fromDate(new Date("2023-01-02T00:00:00.000Z")),
      invoiceId: "invoice-id",
      status: "paid",
      origin: JSON.stringify({ source: "test" }),
      originTransactionId: "transaction-id",
      originTransactionDate: Timestamp.fromDate(new Date("2023-01-03T00:00:00.000Z")),
      processing: "liqpay",
      paymentMethod: "credit_card",
      paymentAmount: 100,
      paymentCurrency: "USD",
      failureCode: null,
      failureMessage: null,
    });
  });

  it("should map PaymentStatusUpdateModel to PaymentStatusUpdate entity", () => {
    const paymentStatusUpdateModel: PaymentStatusUpdateModel = {
      id: "payment-status-update-id",
      createdAt: Timestamp.fromDate(new Date("2023-01-01T00:00:00.000Z")),
      updatedAt: Timestamp.fromDate(new Date("2023-01-02T00:00:00.000Z")),
      invoiceId: "invoice-id",
      status: "paid",
      origin: JSON.stringify({ source: "test" }),
      originTransactionId: "transaction-id",
      originTransactionDate: Timestamp.fromDate(new Date("2023-01-03T00:00:00.000Z")),
      processing: "liqpay",
      paymentMethod: "credit_card",
      paymentAmount: 100,
      paymentCurrency: "USD",
      failureCode: null,
      failureMessage: null,
    };

    const paymentStatusUpdate = paymentStatusUpdateMapper.toDomain(paymentStatusUpdateModel);

    expect(paymentStatusUpdate.id.value).toBe("payment-status-update-id");
    expect(paymentStatusUpdate.createdAt).toEqual(new Date("2023-01-01T00:00:00.000Z"));
    expect(paymentStatusUpdate.updatedAt).toEqual(new Date("2023-01-02T00:00:00.000Z"));
    expect(paymentStatusUpdate.props.invoiceId.value).toBe("invoice-id");
    expect(paymentStatusUpdate.props.status).toBe(PaymentStatus.paid);
    expect(paymentStatusUpdate.props.origin).toEqual({ source: "test" });
    expect(paymentStatusUpdate.props.originTransactionId).toBe("transaction-id");
    expect(paymentStatusUpdate.props.originTransactionDate).toEqual(new Date("2023-01-03T00:00:00.000Z"));
    expect(paymentStatusUpdate.props.processor).toBe(PaymentProcessor.liqpay);
    expect(paymentStatusUpdate.props.paymentMethod).toBe("credit_card");
    expect(paymentStatusUpdate.props.paymentAmount).toBe(100);
    expect(paymentStatusUpdate.props.paymentCurrency).toBe("USD");
    expect(paymentStatusUpdate.props.failureCode).toBeNull();
    expect(paymentStatusUpdate.props.failureMessage).toBeNull();
  });

  it("should handle null failureCode and failureMessage when mapping PaymentStatusUpdate entity to PaymentStatusUpdateModel", () => {
    const paymentStatusUpdate = new PaymentStatusUpdate({
      id: new PaymentStatusUpdateId("payment-status-update-id"),
      createdAt: new Date("2023-01-01T00:00:00.000Z"),
      updatedAt: new Date("2023-01-02T00:00:00.000Z"),
      props: {
        invoiceId: new InvoiceId("invoice-id"),
        status: PaymentStatus.paid,
        origin: { source: "test" },
        originTransactionId: "transaction-id",
        originTransactionDate: new Date("2023-01-03T00:00:00.000Z"),
        processor: PaymentProcessor.liqpay,
        paymentMethod: "credit_card",
        paymentAmount: 100,
        paymentCurrency: "USD",
        failureCode: null,
        failureMessage: null,
      },
    });

    const paymentStatusUpdateModel = paymentStatusUpdateMapper.toPersistence(paymentStatusUpdate);

    expect(paymentStatusUpdateModel.failureCode).toBeNull();
    expect(paymentStatusUpdateModel.failureMessage).toBeNull();
  });

  it("should handle null failureCode and failureMessage when mapping PaymentStatusUpdateModel to PaymentStatusUpdate entity", () => {
    const paymentStatusUpdateModel: PaymentStatusUpdateModel = {
      id: "payment-status-update-id",
      createdAt: Timestamp.fromDate(new Date("2023-01-01T00:00:00.000Z")),
      updatedAt: Timestamp.fromDate(new Date("2023-01-02T00:00:00.000Z")),
      invoiceId: "invoice-id",
      status: "paid",
      origin: JSON.stringify({ source: "test" }),
      originTransactionId: "transaction-id",
      originTransactionDate: Timestamp.fromDate(new Date("2023-01-03T00:00:00.000Z")),
      processing: "liqpay",
      paymentMethod: "credit_card",
      paymentAmount: 100,
      paymentCurrency: "USD",
      failureCode: null,
      failureMessage: null,
    };

    const paymentStatusUpdate = paymentStatusUpdateMapper.toDomain(paymentStatusUpdateModel);

    expect(paymentStatusUpdate.props.failureCode).toBeNull();
    expect(paymentStatusUpdate.props.failureMessage).toBeNull();
  });
});
