import { defineConfig } from "cypress";
import { allureCypress } from "allure-cypress/reporter";
import baseConfig from "./cypress.config";

export default defineConfig({
  ...baseConfig,
  e2e: {
    ...baseConfig.e2e,
    supportFile: "cypress/support/allure.ts",
    setupNodeEvents(on, config) {
      allureCypress(on, config, { resultsDir: "allure-results" });
      return config;
    },
  },
});
