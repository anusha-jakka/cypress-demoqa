import DatePickerPage from '../../pages/DatePickerPage';

const datePickerPage = new DatePickerPage();

describe('DemoQA Date Picker Tests', () => {

    beforeEach(() => {

        datePickerPage.visitDatePickerPage();
    });

    it('Should select a specific date successfully', () => {

        datePickerPage.selectDate(
            'May',
            '2026',
            '15'
        );

        datePickerPage.verifySelectedDate('05/15/2026');
    });

    it('Should select current date', () => {

        const today = new Date();

        const month = today.toLocaleString('default', {
            month: 'long'
        });

        const year = today.getFullYear().toString();

        const day = today.getDate().toString();

        datePickerPage.selectDate(
            month,
            year,
            day
        );
    });

    it('Should change month successfully', () => {

        datePickerPage.openDatePicker();

        datePickerPage.selectMonth('December');

        cy.get('.react-datepicker__current-month')
          .should('contain', 'December');
    });

    it('Should change year successfully', () => {

        datePickerPage.openDatePicker();

        datePickerPage.selectYear('2030');

        cy.get('.react-datepicker__current-month')
          .should('contain', '2030');
    });

    it('Should select date and time successfully', () => {

        datePickerPage.openDateTimePicker();

        cy.get('.react-datepicker__month-read-view')
          .click();

        cy.contains('May').click();

        cy.get('.react-datepicker__year-read-view')
          .click();

        cy.contains('2026').click();

        cy.contains(
            '.react-datepicker__day',
            '20'
        ).click();

        datePickerPage.selectTime('10:30');

        cy.get('#dateAndTimePickerInput')
          .should('contain.value', 'May');
    });

});

describe('DemoQA Date Picker Negative Tests', () => {

    beforeEach(() => {

        datePickerPage.visitDatePickerPage();
    });

    it('Should not allow invalid manual date input', () => {

        cy.get('#datePickerMonthYearInput')
          .clear()
          .type('99/99/9999{enter}');

        cy.get('#datePickerMonthYearInput')
          .should('not.have.value', '99/99/9999');
    });

    it('Should handle empty date input gracefully', () => {

        cy.get('#datePickerMonthYearInput')
          .clear()
          .blur();

        cy.get('#datePickerMonthYearInput')
          .should('exist');
    });

    it('Should prevent alphabetic date input', () => {

        cy.get('#datePickerMonthYearInput')
          .clear()
          .type('abcdef{enter}');

        cy.get('#datePickerMonthYearInput')
          .should('not.have.value', 'abcdef');
    });

    it('Should handle past year selection', () => {

        datePickerPage.selectDate(
            'January',
            '1900',
            '1'
        );

        datePickerPage.verifySelectedDate('01/01/1900');
    });

    it('Should handle future year selection', () => {

        datePickerPage.selectDate(
            'December',
            '2100',
            '31'
        );

        datePickerPage.verifySelectedDate('12/31/2100');
    });

});