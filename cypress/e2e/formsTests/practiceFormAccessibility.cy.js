import practiceFormPage from '../../pages/PracticeFormPage';

// const practiceFormPage = new PracticeFormPage();

describe('DemoQA Practice Form Accessibility Tests', () => {

    beforeEach(() => {

        practiceFormPage.visitPracticeForm();

        cy.injectAxe();
    });

    it('Should not have any detectable accessibility violations', () => {

        cy.checkA11y();
    });

    it('Should support keyboard navigation', () => {

        cy.get('#firstName')
          .focus()
          .should('have.focus');

        cy.focused().tab();

        cy.get('#lastName')
          .should('have.focus');

        cy.focused().tab();

        cy.get('#userEmail')
          .should('have.focus');

        cy.focused().tab();

        cy.get('label[for="gender-radio-1"]')
          .should('exist');
    });

    it('Should have visible labels for all required fields', () => {

        cy.contains('Student Name')
          .should('be.visible');

        cy.contains('Student Email')
          .should('be.visible');

        cy.contains('Gender')
          .should('be.visible');

        cy.contains('Mobile')
          .should('be.visible');
    });

    it('Should have accessible placeholders', () => {

        cy.get('#firstName')
          .should('have.attr', 'placeholder');

        cy.get('#lastName')
          .should('have.attr', 'placeholder');

        cy.get('#userEmail')
          .should('have.attr', 'placeholder');

        cy.get('#userNumber')
          .should('have.attr', 'placeholder');
    });

    it('Should validate semantic form structure', () => {

        cy.get('form')
          .should('exist');

        cy.get('input')
          .each(($el) => {

              cy.wrap($el)
                .should('be.visible');
          });
    });


    it('Should manage focus correctly during form interaction', () => {

        cy.get('#firstName')
          .focus();

        cy.focused()
          .should('have.attr', 'id', 'firstName');

        cy.focused().tab();

        cy.focused()
          .should('have.attr', 'id', 'lastName');
    });


    it('Should meet WCAG AA accessibility standards', () => {

        cy.checkA11y(null, {
            includedImpacts: [
                'critical',
                'serious',
                'moderate'
            ]
        });
    });

    it('Should validate color contrast accessibility', () => {

        cy.checkA11y(null, {
            runOnly: ['color-contrast']
        });
    });

});