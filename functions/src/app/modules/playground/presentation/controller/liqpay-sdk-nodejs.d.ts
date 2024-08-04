declare module "liqpay-sdk-nodejs" {
  export default class LiqPay {
    constructor(public_key: string, private_key: string);

    cnb_form(params: {
      action: string,
      amount: string | number,
      currency: string,
      description: string,
      order_id: string,
      version: string | number,
      language?: string
    }): string;

    cnb_signature(params: {
      action: string,
      amount: string | number,
      currency: string,
      description: string,
      order_id: string,
      version: string | number,
      language?: string
    }): string;

    cnb_params(params: {
      action: string,
      amount: string | number,
      currency: string,
      description: string,
      order_id: string,
      version: string | number,
      language?: string
    }): object;

    cnb_object(params: {
      action: string,
      amount: string | number,
      currency: string,
      description: string,
      order_id: string,
      version: string | number,
      language?: string
    }): { data: string, signature: string };

    str_to_sign(str: string): string;
  }
}
