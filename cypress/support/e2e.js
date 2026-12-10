// "Ξυπνάει" το backend πριν ανοίξει η εφαρμογή: cy.wakeBackend()
// Στο δωρεάν πλάνο του Render το backend κοιμάται και το πρώτο αίτημα
// μπορεί να αργήσει πάνω από 50s, ενώ η εφαρμογή περιμένει μόνο 15s.
// Οποιαδήποτε απάντηση (και 401) σημαίνει ότι το backend είναι πλέον ξύπνιο.
Cypress.Commands.add('wakeBackend', () => {
  cy.request({
    url: Cypress.env('apiUrl') + '/experiences',
    failOnStatusCode: false,
    timeout: 120000,
  });
});

// Κοινή εντολή σύνδεσης για όλα τα tests: cy.login()
// Τα στοιχεία λογαριασμού διαβάζονται από τις μεταβλητές Cypress
// USER_EMAIL / USER_PASSWORD. Αν δεν δοθούν, χρησιμοποιείται ο demo λογαριασμός της Katie.
Cypress.Commands.add('login', () => {
  const email = Cypress.env('USER_EMAIL') || 'katie@pinstory.example';
  const password = Cypress.env('USER_PASSWORD') || 'PinStoryDemo1!';

  cy.wakeBackend();
  cy.visit('/');
  cy.contains('h2', 'Sign in').should('be.visible');
  cy.get('input[name="email"]').clear().type(email);
  cy.get('input[name="password"]').clear().type(password, { log: false });
  cy.contains('button', 'Sign in').click();

  cy.contains('h1', 'Your PinStory', { timeout: 30000 }).should('be.visible');
});
