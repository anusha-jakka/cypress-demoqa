import TextBoxPage from '../../pages/TextBoxPage';

const textBoxPage = new TextBoxPage();

describe('DemoQA Text Box Tests', () => {

    it('Should submit text box form successfully', () => {

        textBoxPage.visitTextBoxPage();

        textBoxPage.fillTextBoxForm(
            'Anusha',
            'anusha@test.com',
            'Hyderabad',
            'Bangalore'
        );

        textBoxPage.verifyName('Anusha');
    });
});

describe('DemoQA Text Box Negative Tests', () => {

    beforeEach(() => {
        textBoxPage.visitTextBoxPage();
    });

    it('Should show validation for invalid email', () => {

        textBoxPage.fillTextBoxForm(
            'Anusha',
            'invalid-email',
            'Hyderabad',
            'Bangalore'
        );

        cy.get('#userEmail')
          .should('have.class', 'field-error');
    });

    it('Should allow submit with empty name', () => {

        textBoxPage.fillTextBoxForm(
            '',
            'test@test.com',
            'Hyderabad',
            'Bangalore'
        );

        cy.get('#name')
          .should('not.exist');
    });

    it('Should allow submit with empty email', () => {

        textBoxPage.fillTextBoxForm(
            'Anusha',
            '',
            'Hyderabad',
            'Bangalore'
        );

        cy.get('#email')
          .should('not.exist');
    });

    it('Should reject malformed email formats', () => {

        const invalidEmails = [
            'abc',
            'abc@',
            '@gmail.com',
            'test@com',
            'test.com'
        ];

        invalidEmails.forEach((email) => {

            textBoxPage.visitTextBoxPage();

            textBoxPage.fillTextBoxForm(
                'Anusha',
                email,
                'Address1',
                'Address2'
            );

            cy.get('#userEmail')
              .should('have.class', 'field-error');
        });
    });

    it('Should handle very long input values', () => {

        const longText = 'A'.repeat(500);

        textBoxPage.fillTextBoxForm(
            longText,
            'test@test.com',
            longText,
            longText
        );

        cy.get('#name')
          .should('contain', longText);
    });

    it('Should trim spaces from input fields', () => {

        textBoxPage.fillTextBoxForm(
            '   Anusha   ',
            'test@test.com',
            ' Hyderabad ',
            ' Bangalore '
        );

        cy.get('#name')
          .should('contain', 'Anusha');
    });
});