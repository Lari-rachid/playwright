const { defineConfig } = require('@playwright/test');
module.exports = defineConfig({
  use: {
    ignoreHTTPSErrors: true,
    screenshot: 'on',
    video: 'on',
  },
  reporter: [['html', { open: 'never' }]],
});
