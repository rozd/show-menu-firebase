# Black-Box Test Harness (`test-harness`)

A pure integration and end-to-end (E2E) test harness with **zero coupling** to backend internals. It is the contract suite for the Vapor backend (`../../show-menu-backend`).

It interacts **only with public contracts**:
- **HTTP/REST endpoints** (`/api/v1/...`) with Bearer tokens.
- **Firebase Auth Emulator** (user creation, ID token issuance, custom claims).
- **Cloud Firestore Emulator** (reading and asserting document states, timestamps, and status fields).

## Guarantees

1. **No imports from backend code.** No in-memory DI overrides, internal DTOs, or mock repositories.
2. **Any target.** The same suite runs against any backend that serves `/api/v1` (local Vapor, or a deployed Cloud Run URL via `TARGET_API_URL`).
3. **Eventual-consistency resilient.** Polling (`waitFor`) instead of `sleep()` while background triggers and Firestore writes settle.

## Quick start

```bash
cd test-harness
npm install
```

Environment variables:

| Variable | Description | Default |
| :--- | :--- | :--- |
| `TARGET_API_URL` | Base URL of the API | `http://127.0.0.1:8080/api/v1` |
| `FIRESTORE_EMULATOR_HOST` | Firestore emulator host:port | `127.0.0.1:9002` |
| `FIREBASE_AUTH_EMULATOR_HOST` | Auth emulator host:port | `127.0.0.1:9099` |
| `FIREBASE_PROJECT_ID` | Project ID | `show-menu-dev` |

Prerequisites: Node 20 (see `../.nvmrc`), and the emulators plus the Vapor backend running. If they are not, tests fail with `ECONNREFUSED`.

## Running

From `show-menu-backend`, the `Makefile` runs the whole loop:

```bash
make emulators                      # terminal 1: auth 9099, firestore 9002, forwarders 9001
make run-local                      # terminal 2: Vapor on :8080
make harness HARNESS_ARGS=smoke     # terminal 3
```

Or directly:

```bash
cd test-harness
npm run test:vapor:local            # full suite
npm run test:smoke                  # health and version endpoints
npm run test:contract               # auth, RBAC, plans CRUD
npm run test:e2e                    # user onboarding and purchase workflows
```

## REST API coverage

Covers every **stable, working** endpoint of the original Firebase backend (`/api/v1`).

| Endpoint | Test file |
| :--- | :--- |
| `GET/POST/PUT/PATCH/DELETE /echo/{hello,echo,version}` | `smoke.test.ts` |
| 401 gate on `/accounts/**`, 403 admin gate on every `/plans/**` route | `auth-rbac.test.ts` |
| `POST /plans/features`, `POST /plans`, `PUT /plans/:id/activate`, `GET /plans/:id` | `plans-lifecycle.test.ts` |
| `PUT /plans/:id`, `PUT /plans/:id/deactivate`, `PUT /plans/:id/features`, `DELETE /plans/:id/features/:featureId`, `PUT /plans/features/:featureId` + 4xx error paths | `plans-management.test.ts` |
| `POST /accounts/:accountId/purchases` (200, 409, 422, 404 account/plan/customer, 400 inactive plan) | `purchase-flow.test.ts` |
| `DELETE /accounts/:accountId/purchases/:invoiceId` (404 unknown invoice; legacy-seeded success) | `purchase-flow.test.ts` |
| Auth `onCreate` -> `users/{uid}`, `accounts/{id}` `onCreate` -> `users/{uid}.accounts` | `user-onboarding.test.ts` |

Plans error paths assert **a 4xx only**: the original Node backend returned `400` for every plans error (including not-found), which a port need not reproduce.

### Known gaps (intentionally not covered)

| Item | Why |
| :--- | :--- |
| `DELETE /accounts/:id/purchases/:invoiceId` success on a real flow | Always `500` in the original Node backend (missing LiqPay path tokens; used `invoiceId` instead of `invoice.orderId`). The cancel test seeds docs to work around this. |
| `DELETE /accounts/:id/subscriptions/:subscriptionId` | Stub returning `200 "OK"`; changes nothing. Only its 401 gate is tested. |
| `GET /echo/environment` | Dumped the server's full `process.env` (information leak); deliberately not part of the contract. |
