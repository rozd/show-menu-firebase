/** @type {import('ts-jest').JestConfigWithTsJest} **/
module.exports = {
  testEnvironment: "node",
  transform: {
    "^.+.tsx?$": ["ts-jest",{}],
  },
  testMatch: [
    "**/?(*.)+(spec|test).[jt]s?(x)"
  ],
  silent: false,
  detectOpenHandles: true,
  setupFilesAfterEnv: [
    "<rootDir>/jest.setup.ts",
  ]
};
