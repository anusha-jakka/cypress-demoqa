import BasePage from './BasePage';

class BookStoreLoginPage extends BasePage {

    selectors = {
        usernameInput: '#userName',
        passwordInput: '#password',
        loginButton: '#login',
        errorMessage: '#name',
        userLabel: '#userName-value'
    }

    visitLoginPage() {
        cy.visit('/login');
    }

    enterUsername(username) {

    cy.get('#userName').clear();

    if (username) {

        cy.get('#userName')
          .type(username);
    }
}

enterPassword(password) {

    cy.get('#password').clear();

    if (password) {

        cy.get('#password')
          .type(password);
    }
}

    clickLogin() {
        cy.get(this.selectors.loginButton)
          .click();
    }

    login(username, password) {

        this.enterUsername(username);

        this.enterPassword(password);

        this.clickLogin();
    }

    verifyLoginSuccess(username) {

        cy.get(this.selectors.userLabel)
          .should('contain', username);
    }

    verifyLoginFailure() {

        cy.get(this.selectors.errorMessage)
          .should('be.visible');
    }
}

export default BookStoreLoginPage;