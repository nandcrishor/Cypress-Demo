const { defineConfig } = require('cypress');

module.exports = defineConfig({
  reporter: 'cypress-mochawesome-reporter',
   retries: {
    runMode: 3,     // When running via `npx cypress run`
    openMode: 0     // When running in Cypress GUI (`npx cypress open`)
  },
  e2e: {
    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on);
    },
  },
});