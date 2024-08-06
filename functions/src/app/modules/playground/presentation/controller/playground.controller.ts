import {Request, Response} from "express";
import axios from "axios";
import * as crypto from "node:crypto";

export class PlaygroundController {
  public async createCheckoutSession(req: Request, res: Response): Promise<void> {
    // const LiqPay = require("liqpay-sdk-nodejs");
    // let liqpay = new LiqPay("sandbox_i31690351206", "sandbox_lAhQx1YmDIMhjNExxKaW0lUIXAq4eMzaIyH8MFmT");
    //
    // const params = liqpay.cnb_params({
    //   "action": "pay",
    //   "amount": "1",
    //   "currency": "USD",
    //   "description": "description text",
    //   "order_id": "order_id_1",
    //   "version": "3"
    // });

    // const value = await liqpay.api("checkout", params);

    const url = await getCheckoutRedirectUrl(
      "sandbox_i31690351206",
      "sandbox_lAhQx1YmDIMhjNExxKaW0lUIXAq4eMzaIyH8MFmT",
      {
        "action": "pay",
        "amount": "1",
        "currency": "USD",
        "description": "description text",
        "order_id": "order_id_1",
        "version": "3"
      },
    );

    console.log(url);

    res.send(url);

    // const html = liqpay.cnb_form({
    //   "action": "pay",
    //   "amount": "1",
    //   "currency": "USD",
    //   "description": "description text",
    //   "order_id": "order_id_1",
    //   "version": "3"
    // });
    // res.render(html);
  }
}


async function getCheckoutRedirectUrl(public_key: string, private_key: string, params: any): Promise<string> {
  // Convert params to the required format and encode in base64
  const data = Buffer.from(JSON.stringify({
    ...params,
    public_key: public_key
  })).toString("base64");

  // Generate the signature
  const str_to_sign = (str: string): string => {
    const sha1 = crypto.createHash("sha1");
    sha1.update(str);
    return sha1.digest("base64");
  };
  const signature = str_to_sign(private_key + data + private_key);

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
  } catch (error) {
    console.error("Error fetching redirect URL:", error);
    throw error;
  }
}
