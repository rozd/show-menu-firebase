import {CheckoutSession} from "../../../domain/entity/checkout-session.enitity";
import {PaymentGateway} from "../payment-gateway";
import axios from "axios";
import {liqpayCheckoutRequestFromInvoice} from "./liqpay.checkout.request";
import {error} from "firebase-functions/logger";
import {liqpayPrivateKey, liqpayPublicKey} from "../../../../../core/config";
import {LiqpayCrypto} from "./liqpay-crypto";
import {LiqPayPaymentStatus} from "./liqpay.payment-status.response";
import {LiqPayMapper} from "./liqpay.mapper";
import {
  PaymentStatusUpdateProps
} from "../../../domain/entity/payment-status-update.props";
import {Invoice} from "../../../domain/entity/invoice.entity";

export class LiqPayPaymentGateway implements PaymentGateway {

  async pay(invoice: Invoice): Promise<string> {
    const request = liqpayCheckoutRequestFromInvoice(invoice, liqpayPublicKey);
    const data = Buffer.from(JSON.stringify(request)).toString("base64");
    const crypto = new LiqpayCrypto(liqpayPrivateKey);
    const signature = crypto.encode(data);
    try {
      console.log(`>>> body: ${JSON.stringify({
        data: data,
        signature: signature
      })}`)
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

  async onPaymentStatus(params: any): Promise<PaymentStatusUpdateProps> {
    const { data, signature } = params;
    const crypto = new LiqpayCrypto(liqpayPrivateKey);
    if (!crypto.verify(data, signature)) {
      throw new Error("Invalid signature");
    }
    const status: LiqPayPaymentStatus = JSON.parse(Buffer.from(data, "base64").toString("utf-8"));
    console.log("Payment status response:", JSON.stringify(status));
    return LiqPayMapper.toPaymentStatusDetails(status);
  }

  cancel(session: CheckoutSession, cancellationReason: string): Promise<void> {
    throw new Error("Method not implemented.");
  }

  refund(invoice: Invoice): Promise<string> {
    throw new Error("Method not implemented.");
  }

}
