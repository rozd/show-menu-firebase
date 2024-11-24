export enum PaymentAction {
  pay = "pay",
  subscribe = "subscribe",
}

export type PaymentActionUnion = keyof typeof PaymentAction;
