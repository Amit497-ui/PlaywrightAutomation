// @ts-check
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({

  testDir: './e2e',
  retries:2,
  workers: 4,
  //fullyParallel: true,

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
      name: 'Firefox',
      use: {
        ...devices['Desktop Firefox'],
        video: 'retain-on-failure',
        viewport: { width: 720, height: 720 },
        trace:'on',
        screenshot:'on'

        
      },
    },
  ],

});