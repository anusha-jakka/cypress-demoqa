describe('Date Picker Accessibility Tests', () => {

    beforeEach(() => {

        cy.visit('/date-picker');

        cy.injectAxe();
    });

    it('Should not have accessibility violations', () => {

        cy.checkA11y();
    });

    it('Should support keyboard navigation', () => {

        cy.get('#datePickerMonthYearInput')
          .focus()
          .should('have.focus');
    });

    it('Should have accessible input fields', () => {

        cy.get('#datePickerMonthYearInput')
          .should('be.visible');

        cy.get('#dateAndTimePickerInput')
          .should('be.visible');
    });

});