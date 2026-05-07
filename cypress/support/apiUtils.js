export class ApiUtils {

    static generateToken(username, password) {

        return cy.request({
            method: 'POST',
            url: '/Account/v1/GenerateToken',
            body: {
                userName: username,
                password: password
            }
        });
    }

    static getBooks() {

        return cy.request({
            method: 'GET',
            url: '/BookStore/v1/Books'
        });
    }

    static getBookByISBN(isbn) {

        return cy.request({
            method: 'GET',
            url: `/BookStore/v1/Book?ISBN=${isbn}`
        });
    }

    // static createUser(username, password) {

    //     return cy.request({
    //         method: 'POST',
    //         url: '/Account/v1/User',
    //         body: {
    //             userName: username,
    //             password: password
    //         },
    //         failOnStatusCode: false
    //     });
    // }

    // static deleteUser(userId, token) {

    //     return cy.request({
    //         method: 'DELETE',
    //         url: `/Account/v1/User/${userId}`,
    //         headers: {
    //             Authorization: `Bearer ${token}`
    //         },
    //         failOnStatusCode: false
    //     });
    // }
}