// Κοινή εντολή σύνδεσης για όλα τα tests: cy.login()
// Τα στοιχεία λογαριασμού διαβάζονται από τις μεταβλητές Cypress
// USER_EMAIL / USER_PASSWORD. Αν δεν δοθούν, χρησιμοποιείται ο demo λογαριασμός της Katie.
Cypress.Commands.add('login', () => {
  const email = Cypress.env('USER_EMAIL') || 'katie@pinstory.example';
  const password = Cypress.env('USER_PASSWORD') || 'PinStoryDemo1!';

  cy.visit('/');
  cy.contains('h2', 'Sign in').should('be.visible');
  cy.get('input[name="email"]').clear().type(email);
  cy.get('input[name="password"]').clear().type(password, { log: false });
  cy.contains('button', 'Sign in').click();

  // Μεγάλο timeout: το backend στο δωρεάν πλάνο του Render μπορεί να "ξυπνάει" έως ~60s
  cy.contains('h1', 'Your PinStory', { timeout: 90000 }).should('be.visible');
});
