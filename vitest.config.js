import {defineConfig} from 'vitest/config';

export default defineConfig({
  test: {
    include: [
      './tests/**/*.test.js'
    ],
    outputFile: './build/test-results.json',
    // test line numbers in the json results, for the test-results doc
    includeTaskLocation: true,
    environment: 'node',
    coverage: {
      provider: 'v8',
      reporter: ['text-summary', 'html'],
      reportsDirectory: './build/coverage',
      exclude: ['tests/**'],
      thresholds: {
        statements: 50,
        branches: 50,
        functions: 50,
        lines: 50
      }
    }
  },
  assetsInclude: [
    '**/*.dcm',
    '**/DICOMDIR',
    '**/*.zip',
  ],
});
