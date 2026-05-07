import BasePage from './BasePage';

class DatePickerPage extends BasePage {

    selectors = {
        datePickerInput: '#datePickerMonthYearInput',
        dateAndTimeInput: '#dateAndTimePickerInput',
        monthSelect: '.react-datepicker__month-select',
        yearSelect: '.react-datepicker__year-select',
        timeList: '.react-datepicker__time-list'
    }

    visitDatePickerPage() {
        cy.visit('/date-picker');
    }

    openDatePicker() {
        cy.get(this.selectors.datePickerInput).click();
    }

    selectMonth(month) {
        cy.get(this.selectors.monthSelect).select(month);
    }

    selectYear(year) {
        cy.get(this.selectors.yearSelect).select(year);
    }

    selectDay(day) {

        cy.get('.react-datepicker__day')
          .not('.react-datepicker__day--outside-month')
          .contains(new RegExp(`^${day}$`))
          .click();
    }

    selectDate(month, year, day) {

        this.openDatePicker();

        this.selectMonth(month);

        this.selectYear(year);

        this.selectDay(day);
    }

    verifySelectedDate(expectedDate) {

        cy.get(this.selectors.datePickerInput)
          .should('have.value', expectedDate);
    }

    openDateTimePicker() {

        cy.get(this.selectors.dateAndTimeInput)
          .click();
    }

    selectTime(time) {

        cy.get(this.selectors.timeList)
          .contains(time)
          .click();
    }
}

export default DatePickerPage;