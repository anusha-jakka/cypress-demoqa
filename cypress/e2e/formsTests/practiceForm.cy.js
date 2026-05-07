import practiceFormPage from '../../pages/PracticeFormPage';

// const practiceFormPage = new PracticeFormPage();

describe('Practice Form Tests', () => {

    beforeEach(() => {
        cy.fixture('userData').as('user');
    });

    it('Should submit student registration form', function () {

        practiceFormPage.visitPracticeForm();

        practiceFormPage.fillStudentForm(this.user);

        practiceFormPage.verifySubmission();
    });
});

describe('DemoQA Practice Form Negative Tests', () => {

    beforeEach(() => {
        practiceFormPage.visitPracticeForm();      
    });

    it('Should not submit form with empty mandatory fields', () => {

        cy.get('#submit')
          .scrollIntoView()
          .click();

        cy.get('#firstName')
          .should('have.css', 'border-color','rgb(220, 53, 69)');

        cy.get('#lastName')
          .should('have.css', 'border-color','rgb(220, 53, 69)');

        cy.get('#userNumber')
          .should('have.css', 'border-color','rgb(220, 53, 69)');

        cy.get('#example-modal-sizes-title-lg')
          .should('not.exist');
    });

    it('Should validate invalid email format', () => {

        cy.get('#firstName').type('Anusha');
        cy.get('#lastName').type('Jakka');
        
        cy.get('#userEmail')
          .type('invalid-email');

        cy.get('label[for="gender-radio-2"]').click();

        cy.get('#userNumber')
          .type('9876543210');

        cy.get('#submit')
          .scrollIntoView()
          .click();

        cy.get('#userEmail')
          .should('have.css', 'border-color','rgb(220, 53, 69)');
    });

    it('Should not allow mobile number less than 10 digits', () => {

        cy.get('#firstName').type('Anusha');
        cy.get('#lastName').type('Jakka');

        cy.get('label[for="gender-radio-2"]').click();

        cy.get('#userNumber')
          .type('12345');

        cy.get('#submit')
          .scrollIntoView()
          .click();

        cy.get('#userNumber')
          .should('have.css', 'border-color','rgb(220, 53, 69)');
    });

    it('Should not allow alphabets in mobile number', () => {

        cy.get('#firstName').type('Anusha');
        cy.get('#lastName').type('Jakka');

        cy.get('label[for="gender-radio-2"]').click();

        cy.get('#userNumber')
          .type('abcd12345');

        cy.get('#submit')
          .scrollIntoView()
          .click();

        cy.get('#userNumber')
          .should('have.css', 'border-color','rgb(220, 53, 69)');
    });


    it('Should handle very long input values', () => {

        const longText = 'A'.repeat(250);

        cy.get('#firstName').type(longText);
        cy.get('#lastName').type(longText);

        cy.get('label[for="gender-radio-2"]').click();

        cy.get('#userNumber')
          .type('9876543210');

        cy.get('#submit')
          .scrollIntoView()
          .click();

        cy.get('#example-modal-sizes-title-lg')
          .should('contain', 'Thanks for submitting the form');
    });

    it('Should not submit with invalid mobile number length', () => {

        cy.get('#firstName').type('Anusha');
        cy.get('#lastName').type('Jakka');

        cy.get('label[for="gender-radio-1"]').click();

        cy.get('#userNumber')
          .type('987654321012345');

        cy.get('#submit')
          .scrollIntoView()
          .click();

        cy.get('td')
          .should('contain', '9876543210');
    });


    it('Should trim leading and trailing spaces', () => {

        cy.get('#firstName').type('   Anusha   ');
        cy.get('#lastName').type('   Jakka   ');

        cy.get('label[for="gender-radio-1"]').click();

        cy.get('#userNumber')
          .type('9876543210');

        cy.get('#submit')
          .scrollIntoView()
          .click();

        cy.get('.table-responsive')
          .should('contain', 'Anusha');
    });

});