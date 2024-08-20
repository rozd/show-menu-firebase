import {onInit} from "firebase-functions";
import {defineSecret, defineString} from "firebase-functions/params";

const BASE_URL = defineString("BASE_URL");

const LIQPAY_PUBLIC_KEY = defineSecret("LIQPAY_PUBLIC_KEY");
const LIQPAY_PRIVATE_KEY = defineSecret("LIQPAY_PRIVATE_KEY");

export let baseUrl: string;
export let liqpayPublicKey: string;
export let liqpayPrivateKey: string;

export function getLiqpayPublicKey(): string {
  return liqpayPublicKey;
}

export function getLiqpayPrivateKey(): string {
  return liqpayPrivateKey;
}

onInit(() => {
  baseUrl = BASE_URL.value();
  liqpayPublicKey = LIQPAY_PUBLIC_KEY.value();
  liqpayPrivateKey = LIQPAY_PRIVATE_KEY.value();
});
