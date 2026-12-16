const { createDefaultPreset } = require("ts-jest");

const tsJestTransformCfg = createDefaultPreset().transform;

/** @type {import("jest").Config} **/
module.exports = {
  testEnvironment: "node",
  preset: '@shelf/jest/mongodb',
  collectCoverage: true,
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/**/*.spec.ts',
    '!src/**/*.test.ts',
    '!src/**/index.ts',
    '!src/data/usecases/add-account/db-add-account-protocols.ts',
    '!src/presentation/controllers/signup/signup-protocols.ts'
  ],
  transform: {
    ...tsJestTransformCfg,
  },
};