import BasePage from './BasePage';

class BrowserWindowPage extends BasePage {

    selectors = {
        newTabButton: '#tabButton',
        newWindowButton: '#windowButton',
        newWindowMessageButton: '#messageWindowButton',
        heading: '#sampleHeading'
    }

    visitBrowserWindowsPage() {
        cy.visit('/browser-windows');
    }

    clickNewTab() {
        cy.get(this.selectors.newTabButton).click();
    }

    clickNewWindow() {
        cy.get(this.selectors.newWindowButton).click();
    }

    clickNewWindowMessage() {
        cy.get(this.selectors.newWindowMessageButton).click();
    }

    verifyNewPageHeading(text) {
        cy.get(this.selectors.heading)
          .should('contain', text);
    }
}

export default BrowserWindowPage;