# Black-Box Test Harness (`test-harness`)

A pure integration and end-to-end (E2E) test harness designed for **zero coupling** with internal backend implementation details.

This harness interacts **only with public contracts**:
- **HTTP/REST Endpoints** (`/api/v1/...`) via standard HTTP requests with Bearer tokens.
- **Firebase Auth Emulator** (User creation, ID token issuance, custom claims).
- **Cloud Firestore Emulator** (Reading and asserting document states, timestamps, and status fields).

It is built to serve as a **Golden Master parity test suite** for refactoring the backend from **Node.js/TypeScript (Firebase Functions)** to **Vapor (Swift) on Cloud Run**.

---

## Architecture & Guarantees

1. **Zero Imports from Backend Code**: The harness imports nothing from `functions/src/`. It does not use in-memory dependency injection overrides (`override()`), internal DTO classes, or mock repositories.
2. **Dual-Target Execution**: The same test suite runs unmodified against:
   - Target A: Current Node.js/TypeScript backend running on Firebase Functions emulator.
   - Target B: Future Swift/Vapor backend running locally or on Cloud Run.
3. **Eventual Consistency Resilience**: Uses configurable polling (`waitFor`) rather than arbitrary `sleep()` timeouts to eliminate flakiness when waiting for background triggers and Firestore writes.

---

## Quick Start

### 1. Install Dependencies
```bash
cd test-harness
npm install
```

### 2. Environment Variables

| Variable | Description | Default (Node Emulator) | Vapor Example |
| :--- | :--- | :--- | :--- |
| `TARGET_API_URL` | Base URL of the API endpoints | `http://127.0.0.1:9001/show-menu-dev/us-central1/default/api/v1` | `http://127.0.0.1:8080/api/v1` |
| `FIRESTORE_EMULATOR_HOST` | Host & port of Firestore emulator | `127.0.0.1:9002` | `127.0.0.1:9002` |
| `FIREBASE_AUTH_EMULATOR_HOST` | Host & port of Auth emulator | `127.0.0.1:9099` | `127.0.0.1:9099` |
| `FIREBASE_PROJECT_ID` | Target project ID | `show-menu-dev` | `show-menu-dev` |

---

## Prerequisites

Before running tests, ensure your local environment satisfies:

1. **Node.js 20 or 22 (`nvm use 22`)**:
   - Cloud Functions v5/v6 and dependencies (`jsonwebtoken`, `buffer-equal-constant-time`) require Node 20 or 22.
   - **Avoid Node 25+ / 26**: Node 25 removed `SlowBuffer`, which causes a fatal runtime crash (`TypeError: Cannot read properties of undefined (reading 'prototype')`) inside the Functions emulator.
2. **Build Cloud Functions**:
   - The Functions TypeScript code must be compiled before emulators boot:
     ```bash
     npm --prefix functions run build
     ```
3. **Emulators Running**:
   - Because this is a **pure black-box harness**, it does not mount in-memory Express instances. It makes real network HTTP calls to port 9001, Auth on 9099, and Firestore on 9002.
   - If emulators are not running, tests fail immediately with connection refused (`ECONNREFUSED`).

---

## Running the Tests

### Method A: Single Automated Command (Recommended for CI / One-Shot Runs)

Runs the build, boots Auth, Firestore, and Functions emulators, executes the test suite, and cleanly terminates the emulators:

```bash
cd test-harness
npm run test:node:emulated
```

Or from the repository root:
```bash
npm --prefix functions run build && firebase emulators:exec --only auth,firestore,functions "cd test-harness && npm test"
```

---

### Method B: Persistent Emulators (Recommended for Fast Interactive Dev)

Keep the emulators running in the background and execute tests instantly:

**Terminal 1 (Start Emulators):**
```bash
# Ensure Node 22 is active
nvm use 22
# Compile functions and start emulators
npm --prefix functions run build
firebase emulators:start --only auth,firestore,functions
```

**Terminal 2 (Run Tests):**
```bash
cd test-harness

# Run all tests:
npm run test:node:local

# Or run specific test suites:
npm run test:smoke      # Health and echo endpoints
npm run test:contract   # Auth, RBAC, and Plans CRUD
npm run test:e2e        # User onboarding & purchase workflows
```

---

### Against Future Vapor Backend (Local or Cloud Run)

Start your Vapor server (e.g. `swift run App serve --port 8080`) pointing to the Firestore (`:9002`) and Auth (`:9099`) emulators:

```bash
cd test-harness
npm run test:vapor:local
```

---

## Test Directory Structure

```
test-harness/
├── src/
│   ├── config.ts                    # Dynamic configuration loader (URL, emulator hosts)
│   ├── index.ts                     # Public API exports
│   ├── clients/
│   │   ├── api-client.ts            # Black-box HTTP client with Bearer auth & JSON handling
│   │   ├── auth-client.ts           # Auth emulator client (create users, mint JWTs, set claims)
│   │   └── firestore-client.ts      # Pure Firestore document & collection inspection client
│   ├── contracts/
│   │   ├── plans.contract.ts        # Contract definitions for Plans and Features
│   │   ├── subscriptions.contract.ts# Contract definitions for Orders, Invoices, Subscriptions
│   │   └── users.contract.ts        # Contract definitions for Users and Accounts
│   └── utils/
│       └── polling.ts               # Asynchronous eventual consistency polling helper
└── tests/
    ├── smoke.test.ts                # Basic health & ping endpoint checks
    ├── auth-rbac.test.ts            # Authentication gates (401) and Admin RBAC (403)
    ├── plans-lifecycle.test.ts      # Admin Plan & Feature CRUD + Firestore state verification
    ├── user-onboarding.test.ts      # Auth user creation -> Firestore account provisioning
    └── purchase-flow.test.ts        # Purchase initiation, duplicate guard (409), cancellation
```
