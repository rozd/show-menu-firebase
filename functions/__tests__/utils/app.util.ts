import * as admin from "firebase-admin";
import app from "../../src/app";
import {triggers} from "../../src";

export function ensureAppLaunched() {
  return app;
}

export async function clearAuth() {
  const users = await admin.auth().listUsers();
  for (const user of users.users) {
    await admin.auth().deleteUser(user.uid);
  }
}

export async function clearFirestore() {
  const collections = await admin.firestore().listCollections();
  for (const collection of collections) {
    const snapshot = await collection.get();
    snapshot.forEach((doc) => {
      doc.ref.delete();
    });
  }
}

export { admin, app, triggers };
