import {admin} from "./app.util";
import {
  CheckoutSessionModel
} from "../../src/app/modules/subscriptions/infrastructure/model/checkout-session.model";
import {
  OrderModel
} from "../../src/app/modules/subscriptions/infrastructure/model/order.model";
import {
  InvoiceModel
} from "../../src/app/modules/subscriptions/infrastructure/model/invoice.model";
import {
  PaymentTransactionModel
} from "../../src/app/modules/subscriptions/infrastructure/model/payment-transaction.model";

export async function getAccountWhereUserIsOwner(userId: string): Promise<string> {
  const ownerRoleSnp = await admin.firestore()
    .collection("users")
    .doc(userId)
    .collection("roles")
    .doc("owner")
    .get()

  const ownerRoleData = ownerRoleSnp.data();
  return ownerRoleData!.accountIds[0];
}

export async function hasPendingCheckoutSessionForAccount(accountId: string): Promise<boolean> {
  const snp = await admin.firestore()
    .collection(`accounts/${accountId}/checkout-sessions`)
    .where("status", "==", "pending")
    .get();
  return !snp.empty;
}

export async function getPendingCheckoutSessionForAccount(accountId: string): Promise<CheckoutSessionModel> {
  const snp = await admin.firestore()
    .collection(`accounts/${accountId}/checkout-sessions`)
    .where("status", "==", "pending")
    .get();
  return snp.docs[0].data() as CheckoutSessionModel;
}

export async function getCheckoutSessionWithPaymentPageURL(accountId: string, paymentPageURL: string): Promise<CheckoutSessionModel | null> {
  const snp = await admin.firestore()
    .collection(`accounts/${accountId}/checkout-sessions`)
    .where("paymentPageURL", "==", paymentPageURL)
    .get();
  if (snp.empty) {
    return null;
  }
  return snp.docs[0].data() as CheckoutSessionModel;
}

export async function getOrder(accountId: string, orderId: string): Promise<OrderModel> {
  const snp = await admin.firestore()
    .doc(`accounts/${accountId}/orders/${orderId}`)
    .get();
  return snp.data() as OrderModel;
}

export async function getInvoice(invoiceId: string): Promise<InvoiceModel> {
  const snp = await admin.firestore()
    .doc(`invoices/${invoiceId}`)
    .get();
  return snp.data() as InvoiceModel;
}

export async function getPaymentTransaction(accountId: string, orderId:string, transactionId: string) {
  const snp = await admin.firestore()
    .doc(`accounts/${accountId}/orders/${orderId}/transactions/${transactionId}`)
    .get();
  return snp.data() as PaymentTransactionModel;
}

export async function getPaymentStatusUpdates(accountId: string, orderId: string, transactionId: string) {
  const snp = await admin.firestore()
    .collection(`accounts/${accountId}/orders/${orderId}/transactions/${transactionId}/updates`)
    .get();
  return snp.docs.map(doc => doc.data());
}

export async function getInvoiceOfOrder(orderId: string): Promise<InvoiceModel> {
  const snp = await admin.firestore()
    .collectionGroup("invoices")
    .where("orderId", "==", orderId)
    .get();
  return snp.docs[0].data() as InvoiceModel;
}

export async function clearAccount(accountId: string) {
  const collections = await admin.firestore().doc(`accounts/${accountId}`).listCollections();
  for (const collection of collections) {
    const docs = await collection.listDocuments();
    for (const doc of docs) {
      await doc.delete();
    }
  }
}

export async function clearInvoices() {
  const invoicesSnp = await admin.firestore()
    .collectionGroup("invoices")
    .get();
  for (const invoiceDoc of invoicesSnp.docs) {
    await invoiceDoc.ref.delete();
  }
}
