import { defineConfig } from 'cypress';

export default defineConfig({
  video: false,
  e2e: {
    // Η διεύθυνση όπου τρέχει το frontend (npm run dev)
    baseUrl: 'http://localhost:5173',
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx}',
    supportFile: 'cypress/support/e2e.js',
  },
});
