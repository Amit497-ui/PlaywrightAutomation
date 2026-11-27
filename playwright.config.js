// @ts-check
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({

  testDir: './e2e',

  timeout: 40000,

  expect: {
    timeout: 40000,
  },

  reporter: 'html',

  use: {
    headless: false,
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
      },
    },
  ],

});