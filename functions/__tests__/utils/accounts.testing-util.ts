import {admin} from "./app.testing-util";

export async function accountIdForUser(userId: string): Promise<string> {
  const ownerRoleSnp = await admin.firestore()
    .collection("users")
    .doc(userId)
    .collection("roles")
    .doc("owner")
    .get()

  const ownerRoleData = ownerRoleSnp.data();
  return ownerRoleData!.accountIds[0];
}
