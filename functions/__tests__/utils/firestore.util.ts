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
import {
  SubscriptionStatus
} from "../../src/app/modules/subscriptions/domain/vo/subscription-status";
import {
  SubscriptionModel
} from "../../src/app/modules/subscriptions/infrastructure/model/subscription.model";

// MARK: - Account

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

// MARK: - Checkout Session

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

// MARK: - Order

export async function getOrder(accountId: string, orderId: string): Promise<OrderModel> {
  const snp = await admin.firestore()
    .doc(`accounts/${accountId}/orders/${orderId}`)
    .get();
  return snp.data() as OrderModel;
}

// MARK: - Invoice

export async function getInvoice(invoiceId: string): Promise<InvoiceModel> {
  const snp = await admin.firestore()
    .doc(`invoices/${invoiceId}`)
    .get();
  return snp.data() as InvoiceModel;
}

export async function getInvoiceOfOrder(orderId: string): Promise<InvoiceModel> {
  const snp = await admin.firestore()
    .collectionGroup("invoices")
    .where("orderId", "==", orderId)
    .get();
  return snp.docs[0].data() as InvoiceModel;
}

// MARK: - Payment Transaction

export async function getPaymentTransaction(accountId: string, orderId:string, transactionId: string) {
  const snp = await admin.firestore()
    .doc(`accounts/${accountId}/orders/${orderId}/transactions/${transactionId}`)
    .get();
  return snp.data() as PaymentTransactionModel;
}

// MARK: - Payment Status Updates

export async function getPaymentStatusUpdates(accountId: string, orderId: string, transactionId: string) {
  const snp = await admin.firestore()
    .collection(`accounts/${accountId}/orders/${orderId}/transactions/${transactionId}/updates`)
    .get();
  return snp.docs.map(doc => doc.data());
}

// MARK: - Subscription

export async function getSubscriptionsWithStatus(accountId: string, status: SubscriptionStatus): Promise<SubscriptionModel[]> {
  const snp = await admin.firestore()
    .collection(`accounts/${accountId}/subscriptions`)
    .where("status", "==", status)
    .get();
  return snp.docs.map(doc => doc.data() as SubscriptionModel);
}

export async function getSubscriptionForOrder(accountId: string, orderId: string): Promise<SubscriptionModel> {
  const snp = await admin.firestore()
    .collection(`accounts/${accountId}/subscriptions`)
    .where("orderId", "==", orderId)
    .get();
  return snp.docs[0].data() as SubscriptionModel;
}

export async function addSubscription(accountId: string, subscription: SubscriptionModel) {
  await admin.firestore()
    .doc(`accounts/${accountId}/subscriptions/${subscription.id}`)
    .set(subscription);
}

// MARK: - Clear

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
