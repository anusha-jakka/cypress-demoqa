class BasePage {

    visit(path) {
        cy.visit(path);
    }

    clickElement(locator) {
        cy.get(locator).click();
    }

    typeText(locator, text) {
        cy.get(locator).clear().type(text);
    }

    getElement(locator) {
        return cy.get(locator);
    }
}

export default BasePage;