import {CheckoutSession} from "../entity/checkout-session.enitity";

export interface CreateCheckoutSessionContract {

  createCheckoutSession(): Promise<CheckoutSession>

}
