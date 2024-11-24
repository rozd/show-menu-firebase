export enum PaymentProcessor {
  liqpay = "liqpay",
}

export type PaymentProcessorUnion = keyof typeof PaymentProcessor;
