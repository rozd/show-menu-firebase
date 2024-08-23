import { CheckoutSession } from "../../../src/app/modules/subscriptions/domain/entity/checkout-session.enitity";
import { Invoice } from "../../../src/app/modules/subscriptions/domain/entity/invoice.entity";
import { PaymentStatusUpdateProps } from "../../../src/app/modules/subscriptions/domain/entity/payment-status-update.props";
import {
  PaymentGateway
} from "../../../src/app/modules/subscriptions/infrastructure/service/payment-gateway";

export interface PaymentGatewayFunctions {
  pay?: (invoice: Invoice) => Promise<string>;
  cancel?: (session: CheckoutSession, cancellationReason: string) => Promise<void>;
  refund?: (invoice: Invoice) => Promise<string>;
  onPaymentStatus?: (params: any) => Promise<PaymentStatusUpdateProps>;
}

export class PaymentGatewayMock implements PaymentGateway {
  constructor(
    private readonly functions: PaymentGatewayFunctions
  ) {
  }

  pay(invoice: Invoice): Promise<string> {
    return this.functions.pay?.(invoice) ?? Promise.reject("Not implemented");
  }

  cancel(session: CheckoutSession, cancellationReason: string): Promise<void> {
    return this.functions.cancel?.(session, cancellationReason) ?? Promise.reject("Not implemented");
  }

  refund(invoice: Invoice): Promise<string> {
    return this.functions.refund?.(invoice) ?? Promise.reject("Not implemented");
  }

  onPaymentStatus(params: any): Promise<PaymentStatusUpdateProps> {
    return this.functions.onPaymentStatus?.(params) ?? Promise.reject("Not implemented");
  }

}
