# show-menu-firebase

Firebase project configuration and local tooling for the show-menu backend. The backend itself is the Vapor (Swift) service in `../show-menu-backend`; the former Node/Cloud Functions app has been removed from this repo (see git history).

| Path | Purpose |
| :--- | :--- |
| `firestore.rules`, `firestore.indexes.json` | Firestore security rules and indexes (including the collection-group index the subscription expiration job needs). |
| `storage.rules` | Cloud Storage rules (used by the Flutter app). |
| `firebase.json` | Production deploy config: Firestore + Storage rules, indexes. |
| `firebase.vapor.json` | Emulator config for the Vapor loop: auth 9099, firestore 9002, functions 9001 (runs `forwarders/`). |
| `forwarders/` | **Emulator-only** bridge: Auth/Firestore emulator triggers → CloudEvents POST to the Vapor backend. Never deployed; production uses `show-menu-backend/cloud-functions`. |
| `test-harness/` | Black-box contract and E2E suite run against the Vapor backend. |
| `.docs/` | Domain diagrams (subscriptions, orders, payments). |

## Local loop

Driven from `show-menu-backend` (`make emulators`, `make run-local`, `make harness`). See `forwarders/README.md` and `test-harness/README.md`.

```bash
firebase emulators:start --config firebase.vapor.json --only auth,firestore,functions --project show-menu-dev
```
