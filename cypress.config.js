import { defineConfig } from 'cypress';
import { existsSync, readFileSync } from 'node:fs';

// Η διεύθυνση του backend: από τη μεταβλητή περιβάλλοντος VITE_API_URL
// (π.χ. στο GitHub Actions), αλλιώς από το αρχείο .env, αλλιώς το τοπικό backend.
function apiUrl() {
  if (process.env.VITE_API_URL) return process.env.VITE_API_URL;
  if (existsSync('.env')) {
    const line = readFileSync('.env', 'utf8')
      .split(/\r?\n/)
      .find((l) => l.startsWith('VITE_API_URL='));
    if (line) return line.slice('VITE_API_URL='.length).trim();
  }
  return 'http://localhost:3000/api';
}

export default defineConfig({
  video: false,
  e2e: {
    // Η διεύθυνση όπου τρέχει το frontend (npm run dev)
    baseUrl: 'http://localhost:5173',
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx}',
    supportFile: 'cypress/support/e2e.js',
    env: { apiUrl: apiUrl() },
  },
});
