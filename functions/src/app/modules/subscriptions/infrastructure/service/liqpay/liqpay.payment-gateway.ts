import {CheckoutSession} from "../../../domain/entity/checkout-session.enitity";
import {Order} from "../../../domain/entity/order.entity";
import {PaymentGateway} from "../payment-gateway";
import * as crypto from "node:crypto";
import axios from "axios";
import {liqpayCheckoutRequestFromOrder} from "./liqpay.checkout.request";
import {error} from "firebase-functions/logger";
import {liqpayPrivateKey, liqpayPublicKey} from "../../../../../core/config";

export class LiqPayPaymentGateway implements PaymentGateway {
  constructor() {
  }

  async checkout(order: Order): Promise<string> {
    const request = liqpayCheckoutRequestFromOrder(order, liqpayPublicKey);
    // Convert params to the required format and encode in base64
    console.log(`>>> ${JSON.stringify(request)}`);
    const data = Buffer.from(JSON.stringify(request)).toString("base64");

    // Generate the signature
    const str_to_sign = (str: string): string => {
      const sha1 = crypto.createHash("sha1");
      sha1.update(str);
      return sha1.digest("base64");
    };
    const signature = str_to_sign(liqpayPrivateKey + data + liqpayPrivateKey);

    try {
      // Make the HTTP request
      const response = await axios.post("https://www.liqpay.ua/api/3/checkout", null, {
        params: {
          data: data,
          signature: signature
        },
        maxRedirects: 0, // Prevent axios from following redirects
        validateStatus: function (status: number) {
          return status >= 200 && status < 303; // Accept 302 responses
        }
      });

      // Extract the redirect URL
      if (response.status === 302 && response.headers.location) {
        return response.headers.location;
      } else {
        throw new Error("Expected a redirect response but did not receive one.");
      }
    } catch (e) {
      error("Error fetching redirect URL:", e);
      throw e;
    }
  }

  cancel(session: CheckoutSession, cancellationReason: string): Promise<void> {
    throw new Error("Method not implemented.");
  }


}
