import BasePage from './BasePage';

class TextBoxPage extends BasePage {

    selectors = {
        fullName: '#userName',
        email: '#userEmail',
        currentAddress: '#currentAddress',
        permanentAddress: '#permanentAddress',
        submitBtn: '#submit',
        outputName: '#name'
    }

    visitTextBoxPage() {
        cy.visit('/text-box');
    }

    fillTextBoxForm(name, email, current, permanent) {

        if (name)
            cy.get(this.selectors.fullName).clear().type(name);

        if (email)
            cy.get(this.selectors.email).clear().type(email);

        if (current)
            cy.get(this.selectors.currentAddress).clear().type(current);

        if (permanent)
            cy.get(this.selectors.permanentAddress).clear().type(permanent);

        cy.get(this.selectors.submitBtn)
          .scrollIntoView()
          .click();
    }
    verifyName(name) {
        cy.get(this.selectors.outputName)
          .should('contain', name);
    }
}

export default TextBoxPage;