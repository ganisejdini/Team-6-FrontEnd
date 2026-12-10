// HAPPY PATH 2
// Οθόνες: Login -> Explore -> Profile
describe('Happy path: ενημέρωση και διατήρηση στοιχείων προφίλ', () => {
  it('ο χρήστης ενημερώνει το προφίλ του και οι αλλαγές διατηρούνται μετά από reload', () => {
    const nationality = `Greek-${Date.now()}`;

    // 1. Σύνδεση και άφιξη στην οθόνη Explore
    cy.login();

    // 2. Explore -> Profile
    cy.contains('a', 'Profile').click();
    cy.location('pathname').should('eq', '/profile');
    cy.contains('h1', 'Personal information').should('be.visible');

    // 3. Επεξεργασία πεδίων προφίλ και αποθήκευση (το gender είναι υποχρεωτικό στη φόρμα)
    cy.get('input[name="nationality"]').clear().type(nationality);
    cy.get('input[name="gender"]').clear().type('Female');
    cy.contains('button', 'Save profile').click();

    // 4. Επιβεβαίωση μηνύματος επιτυχίας
    cy.contains('[role="status"]', 'Personal Information saved successfully', {
      timeout: 30000,
    }).should('be.visible');

    // 5. Reload και έλεγχος ότι η αλλαγή αποθηκεύτηκε στο backend
    cy.reload();
    cy.contains('h1', 'Personal information', { timeout: 30000 }).should(
      'be.visible',
    );
    cy.get('input[name="nationality"]').should('have.value', nationality);
  });
});
