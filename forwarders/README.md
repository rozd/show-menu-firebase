# forwarders

Functions codebase used **only by the Firebase emulators** during the Vapor migration.
It bridges Auth / Firestore emulator triggers to the Vapor backend (CloudEvents POST to
`http://localhost:8080/api/v1/events/eventarc`, operation `handleEventarcEvent`). In production the equivalent job is done by the gen-1
forwarders in `show-menu-backend/cloud-functions`. Never deployed.

```bash
npm install && npm run build
firebase emulators:start --config firebase.vapor.json --only auth,firestore,functions --project show-menu-dev
```
