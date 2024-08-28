import * as request from "supertest";
import app from "../../src/app";
import {
  liqpaySubscriptionSuccessCallbackDataWith
} from "../utils/data/payment-gateway.response";
import {
  LiqpayCrypto
} from "../../src/app/modules/subscriptions/infrastructure/service/liqpay/liqpay-crypto";
import {liqpayPrivateKey} from "../../src/app/core/config";

export async function liqpaySendSubscriptionSuccess(
  invoiceId: string,
  transactionId: number,
) {

  const crypto = new LiqpayCrypto(liqpayPrivateKey);
  const req = liqpaySubscriptionSuccessCallbackDataWith(invoiceId, transactionId);
  const data = Buffer.from(JSON.stringify(req)).toString("base64");
  const signature = crypto.encode(data);


  return await request(app)
    .post("/api/v1/payment_callback")
    .send({
      data,
      signature
    });
}
