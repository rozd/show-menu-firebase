// This runs before each test file
process.env.GOOGLE_CLOUD_PROJECT = "show-menu-dev";
process.env.FIRESTORE_EMULATOR_HOST = "localhost:9002";
process.env.FIREBASE_AUTH_EMULATOR_HOST = "localhost:9099";

// // Optional: Clear any existing Firebase app instances
// import * as admin from "firebase-admin";
// admin.apps.forEach(app => app.delete());
