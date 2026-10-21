const { createDefaultPreset } = require("ts-jest");

const tsJestTransformCfg = createDefaultPreset().transform;

/** @type {import("jest").Config} **/
module.exports = {
  testEnvironment: "node",
  // So procura testes no codigo-fonte; o dist tem a versao compilada em JS
  roots: ["<rootDir>/src"],
  transform: {
    ...tsJestTransformCfg,
  },
};