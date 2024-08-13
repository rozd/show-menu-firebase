import {
  PaymentStatusChangeContract
} from "../repository/payment-processing.contracts";

export class PaymentStatusChangeUseCase {
  constructor(
    private readonly payments: PaymentStatusChangeContract,
  ) {
  }

  async execute(params: any): Promise<any> {
    return this.payments.paymentStatusChange(params);
  }

}
