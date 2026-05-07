const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://demoqa.com',
    viewportWidth: 1366,
    viewportHeight: 768,
    chromeWebSecurity: false,
    video: true,

    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});