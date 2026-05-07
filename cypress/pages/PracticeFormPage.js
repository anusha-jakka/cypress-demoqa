import BasePage from './BasePage';

class PracticeFormPage extends BasePage {

    selectors = {
        firstName: '#firstName',
        lastName: '#lastName',
        email: '#userEmail',
        genderMale: 'label[for="gender-radio-2"]',
        mobile: '#userNumber',
        submitBtn: '#submit',
        modalTitle: '#example-modal-sizes-title-lg'
    }

    visitPracticeForm() {
        cy.visit('/automation-practice-form');
    }

    fillStudentForm(user) {

        this.typeText(this.selectors.firstName, user.firstName);
        this.typeText(this.selectors.lastName, user.lastName);
        this.typeText(this.selectors.email, user.email);

        cy.get(this.selectors.genderMale).click();

        this.typeText(this.selectors.mobile, user.mobile);

        cy.get(this.selectors.submitBtn)
          .scrollIntoView()
          .click();
    }

    enterFirstName(name) {
        cy.get(this.selectors.firstName).clear().type(name);
    }

    enterLastName(name) {
        cy.get(this.selectors.lastName).clear().type(name);
    }

    enterEmail(email) {
        cy.get(this.selectors.email).clear().type(email);
    }

    selectGender() {
        cy.get(this.selectors.genderMale).click();
    }

    enterMobile(number) {
        cy.get(this.selectors.mobile).clear().type(number);
    }

    clickSubmit() {
        cy.get(this.selectors.submitBtn)
          .scrollIntoView()
          .click();
    }

    verifySubmission() {
        cy.get(this.selectors.modalTitle)
          .should('contain', 'Thanks for submitting the form');
    }
}

export default new PracticeFormPage();