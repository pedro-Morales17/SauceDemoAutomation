import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  
  reporter: [
    ['list'],
    ['html', {
        outputFolder: 'reports/html',
        open: 'always'
    }]
]
});