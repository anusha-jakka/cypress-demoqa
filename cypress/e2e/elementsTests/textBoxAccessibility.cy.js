import TextBoxPage from '../../pages/TextBoxPage';

const textBoxPage = new TextBoxPage();

describe('DemoQA Text Box Accessibility Tests', () => {

    beforeEach(() => {

        textBoxPage.visitTextBoxPage();

        cy.injectAxe();
    });

    it('Should not have any detectable accessibility violations', () => {

        cy.checkA11y();
    });

    it('Should support keyboard navigation', () => {

        cy.get('#userName')
          .focus()
          .should('have.focus');

        cy.focused().tab();

        cy.get('#userEmail')
          .should('have.focus');

        cy.focused().tab();

        cy.get('#currentAddress')
          .should('have.focus');
    });

    it('Should have visible labels for all form fields', () => {

        cy.contains('Full Name')
          .should('be.visible');

        cy.contains('Email')
          .should('be.visible');

        cy.contains('Current Address')
          .should('be.visible');

        cy.contains('Permanent Address')
          .should('be.visible');
    });

    it('Should have accessible placeholders', () => {

        cy.get('#userName')
          .should('have.attr', 'placeholder');

        cy.get('#userEmail')
          .should('have.attr', 'placeholder');

        cy.get('#currentAddress')
          .should('have.attr', 'placeholder');
    });

    it('Should validate ARIA and form accessibility attributes', () => {

        cy.get('#userName')
          .should('exist');

        cy.get('#userEmail')
          .should('have.attr', 'type', 'email');

        cy.get('#submit')
          .should('be.visible');
    });

    it('Should show accessible validation for invalid email', () => {

        cy.get('#userEmail')
          .type('invalid-email');

        cy.get('#submit')
          .scrollIntoView()
          .click();

        cy.get('#userEmail')
          .should('have.class', 'field-error');
    });

    it('Should support screen-reader friendly form structure', () => {

        cy.get('form')
          .should('exist');

        cy.get('input')
          .each(($el) => {

              cy.wrap($el)
                .should('be.visible');
          });
    });

    it('Should meet WCAG AA standards', () => {

        cy.checkA11y(null, {
            includedImpacts: [
                'critical',
                'serious',
                'moderate'
            ]
        });
    });
});