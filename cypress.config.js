const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://jupiter.cloud.planittesting.com',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    video: true,
    screenshotOnRunFailure: true,
   
      setupNodeEvents(on, config) {
  on('task', {
    print(message) {
      console.log(message);
      return null;
    }
  });
}
      // implement node event listeners here
    },
  },
);
