// Emulator bridge entry point (S01 skeleton).
//
// Triggers added by later steps use the firebase-functions **v1** API
// (`import * as functions from "firebase-functions/v1"`) and POST CloudEvents
// to the Vapor backend (BACKEND_WEBHOOK_URL ?? http://localhost:8080):
//   - S07: auth onCreate / onDelete
//   - S08: firestore.document("accounts/{accountId}").onCreate
// Nothing is exported yet, so the functions emulator loads this codebase empty.
export {};
