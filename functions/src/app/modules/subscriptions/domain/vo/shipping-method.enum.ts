export enum ShippingMethod {
  electronic = "electronic",
}

export type ShippingMethodUnion = keyof typeof ShippingMethod;
