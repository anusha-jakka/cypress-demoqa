import { ApiUtils } from '../../support/apiUtils';

describe('DemoQA Book Store API Tests', () => {

    beforeEach(() => {

        cy.fixture('books')
          .as('bookData');
    });

    it('Should fetch all books successfully', () => {

        ApiUtils.getBooks()
            .then((response) => {

                expect(response.status).to.eq(200);

                expect(response.body.books)
                    .to.have.length.greaterThan(0);
            });
    });

    it('Should fetch book by ISBN', function () {

        ApiUtils.getBookByISBN(this.bookData.isbn)
            .then((response) => {

                expect(response.status).to.eq(200);

                expect(response.body)
                    .to.have.property('isbn');

                expect(response.body.isbn)
                    .to.eq(this.bookData.isbn);
            });
    });

});