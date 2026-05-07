import BasePage from './BasePage';

class HomePage extends BasePage {

    elementsCard() {
        return cy.contains('Elements');
    }

    formsCard() {
        return cy.contains('Forms');
    }

    openElements() {
        this.elementsCard().click();
    }

    openForms() {
        this.formsCard().click();
    }
}

export default HomePage;