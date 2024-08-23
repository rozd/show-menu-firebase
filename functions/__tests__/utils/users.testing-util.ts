import * as admin from "firebase-admin";
import {auth} from "firebase-admin";
import axios from "axios";
import UserRecord = auth.UserRecord;

export interface UserWithIdToken {
  uid: string;
  token: string;
  email?: string;
  phone?: string;
}

async function testingUserWithEmail(email: string): Promise<UserWithIdToken> {
  return await retrieveUserWithEmail(email) ||
         await registerUserWithEmail(email);
}

async function registerUserWithEmail(email: string): Promise<UserWithIdToken> {
  let user = await admin.auth().createUser({
    email: email,
    password: "correct",
  });
  let uid = user.uid;
  let token = await getIdTokenForUser(user);
  return await new Promise((resolve, reject) => {
    setTimeout(() => {
      reject("registerUserWithEmail timeout");
    }, 10000);
    admin.firestore()
      .collection("users")
      .doc(uid)
      .onSnapshot((doc) => {
        if (doc.exists) {
          resolve({
            ...user,
            token: token
          });
        }
      })
  });
}

async function retrieveUserWithEmail(email: string): Promise<UserWithIdToken | null> {
  let snp = await admin.firestore()
    .collection("users")
    .select("email", "==", email)
    .get();
  if (snp.empty) {
    return null;
  }
  let uid = snp.docs[0].id;
  let user = await admin.auth().getUser(uid);
  let token = await getIdTokenForUser(user);
  return {
    ...user,
    token: token
  };
}

async function getIdTokenForUser(user: UserRecord): Promise<string> {
  // Create a custom token
  const token = await admin.auth().createCustomToken(user.uid);

  const res = await axios.post(
    "http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1/accounts:signInWithCustomToken?key=test-api-key",
    {
      token,
      returnSecureToken: true,
    },
  )
  return  res.data.idToken
}

export { testingUserWithEmail };
