// HAPPY PATH 1
// Οθόνες: Login -> Explore -> Create -> Details
describe('Happy path: δημιουργία εμπειρίας από το Explore', () => {
  it('ο χρήστης δημιουργεί εμπειρία και ανοίγει τις λεπτομέρειές της', () => {
    // Μοναδικός τίτλος, ώστε να βρίσκουμε σίγουρα τη δική μας εμπειρία
    const title = 'Cypress test ' + Date.now();
    const location = 'Λευκός Πύργος';

    // 1. Σύνδεση και άφιξη στην οθόνη Explore
    cy.login();

    // 2. Explore -> Create
    cy.contains('a', 'Add experience').click();
    cy.location('pathname').should('eq', '/new');
    cy.contains('h1', 'Create new experience').should('be.visible');

    // 3. Συμπλήρωση της φόρμας
    cy.get('input[name="location"]').type(location);
    cy.get('input[name="date"]').type('2026-12-01');
    cy.get('input[name="title"]').type(title);
    cy.get('select[name="category"]').select('Sights');
    cy.get('select[name="visibility"]').select('public');
    cy.contains('button', 'Save experience').click();

    // 4. Επιστροφή στο Explore με μήνυμα επιτυχίας, και η νέα κάρτα εμφανίζεται
    cy.location('pathname', { timeout: 30000 }).should('eq', '/');
    cy.contains('[role="status"]', 'Experience created!').should('be.visible');
    cy.contains('.card', title).should('be.visible').click();

    // 5. Οθόνη Details: σωστά στοιχεία
    cy.location('pathname').should('include', '/experience/');
    cy.contains('h1', title).should('be.visible');
    cy.get('.meta').should('contain', location).and('contain', '2026-12-01');
    cy.get('.tag').should('contain', 'Sights');

    // 6. Καθαρισμός: διαγραφή της εμπειρίας που φτιάξαμε
    cy.contains('button', 'Delete experience').click();
    cy.contains('button', 'Confirm deletion').click();
    cy.location('pathname', { timeout: 30000 }).should('eq', '/');
    cy.contains('[role="status"]', 'Experience deleted').should('be.visible');
    cy.contains('.card', title).should('not.exist');
  });
});
