import * as request from "supertest";
import app from "../../src/app";
import {
  liqpaySubscriptionSuccessCallbackDataWith
} from "../utils/data/payment-gateway.response";
import {liqpayPrivateKey} from "../../src/app/core/config";
import crypto from "node:crypto";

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

export class LiqpayCrypto {
  constructor(
    private readonly privateKey: string,
  ) {}

  encode(data: string): string {
    const string = `${this.privateKey}${data}${this.privateKey}`;
    const sha1 = crypto.createHash("sha1");
    sha1.update(string);
    return sha1.digest("base64");
  }

  verify(data: string, signature: string): boolean {
    const encoded = this.encode(data);
    return encoded === signature;
  }
}
