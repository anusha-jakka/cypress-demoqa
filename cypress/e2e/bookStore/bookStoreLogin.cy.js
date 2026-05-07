import BookStoreLoginPage from '../../pages/BookStoreLoginPage';

const loginPage = new BookStoreLoginPage();

describe('DemoQA Book Store Login Tests', () => {

    beforeEach(() => {

        loginPage.visitLoginPage();

        cy.fixture('bookStoreUser')
          .as('users');
    });

    it('Should login successfully with valid credentials', function () {

        loginPage.login(
            this.users.validUser.username,
            this.users.validUser.password
        );

        loginPage.verifyLoginSuccess(
            this.users.validUser.username
        );
    });

});

describe('DemoQA Book Store Negative Login Tests', () => {

    beforeEach(() => {

        loginPage.visitLoginPage();

        cy.fixture('bookStoreUser')
          .as('users');
    });

    it('Should not login with invalid credentials', function () {

        loginPage.login(
            this.users.invalidUser.username,
            this.users.invalidUser.password
        );

        loginPage.verifyLoginFailure();
    });

    it('Should not login with empty credentials', function () {

        loginPage.login(
            this.users.emptyUser.username,
            this.users.emptyUser.password
        );
        cy.get('#userName')
          .should('have.css', 'border-color','rgb(220, 53, 69)');

        cy.get('#password')
          .should('have.css', 'border-color','rgb(220, 53, 69)');
        // loginPage.verifyLoginFailure();
    });

    it('Should not login with empty username', function () {

        loginPage.login(
            '',
            this.users.validUser.password
        );

        cy.get('#userName')
          .should('have.css', 'border-color','rgb(220, 53, 69)');
    });

    it('Should not login with empty password', function () {

        loginPage.login(
            this.users.validUser.username,
            ''
        );

        cy.get('#password')
          .should('have.css', 'border-color','rgb(220, 53, 69)');
    });

    it('Should validate login button visibility', () => {

        cy.get('#login')
          .should('be.visible');
    });

    it('Should validate password field is masked', () => {

        cy.get('#password')
          .should('have.attr', 'type', 'password');
    });

});