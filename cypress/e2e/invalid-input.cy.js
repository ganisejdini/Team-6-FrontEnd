// UNHAPPY PATH
// Οθόνες: Login -> Explore -> Create
describe('Unhappy path: λάθος δεδομένα', () => {
  it('η φόρμα δεν υποβάλλεται όταν λείπει το υποχρεωτικό πεδίο Location', () => {
    cy.login();
    cy.contains('a', 'Add experience').click();
    cy.location('pathname').should('eq', '/new');

    // Συμπληρώνουμε μόνο την ημερομηνία, αφήνουμε το Location κενό
    cy.get('input[name="date"]').type('2026-12-01');
    cy.get('input[name="title"]').type('Χωρίς τοποθεσία');
    cy.contains('button', 'Save experience').click();

    // Ο browser μπλοκάρει την υποβολή: μένουμε στη φόρμα
    cy.location('pathname').should('eq', '/new');
    cy.contains('[role="status"]', 'Experience created!').should('not.exist');

    // Το πεδίο Location είναι άκυρο και έχει μήνυμα σφάλματος
    cy.get('input[name="location"]')
      .should('match', ':invalid')
      .then(($input) => {
        expect($input[0].validationMessage).to.not.be.empty;
      });
  });

  it('η σύνδεση με λάθος κωδικό εμφανίζει μήνυμα σφάλματος', () => {
    cy.wakeBackend();
    cy.visit('/');
    cy.get('input[name="email"]').clear().type('katie@pinstory.example');
    cy.get('input[name="password"]').clear().type('WrongPassword123');
    cy.contains('button', 'Sign in').click();

    // Εμφανίζεται μήνυμα λάθους από το backend και ο χρήστης μένει στη σύνδεση
    cy.get('[role="alert"]', { timeout: 30000 })
      .should('be.visible')
      .and('contain', 'Incorrect email or password');
    cy.contains('h2', 'Sign in').should('be.visible');
    cy.contains('h1', 'Your PinStory').should('not.exist');
  });
});
