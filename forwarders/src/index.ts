// Emulator bridge entry point. Triggers use the firebase-functions **v1** API and
// POST CloudEvents to the Vapor backend (BACKEND_WEBHOOK_URL ?? http://localhost:8080/api/v1/events/eventarc):
//   - S07: auth onCreate / onDelete            (this file)
//   - S08: firestore.document("accounts/{accountId}").onCreate
export {onUserCreated} from "./triggers/on-user-created.trigger";
export {onUserDeleted} from "./triggers/on-user-deleted.trigger";
export {onAccountCreated} from "./triggers/on-account-created.trigger";
