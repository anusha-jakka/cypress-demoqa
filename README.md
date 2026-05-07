# Cypress DemoQA Automation Framework

Automation framework built using Cypress and JavaScript with Page Object Model (POM) architecture for testing the DemoQA website.

## Application Under Test

https://demoqa.com

---

# Tech Stack

- Cypress
- JavaScript
- Page Object Model (POM)
- cypress-axe
- axe-core
- cypress-plugin-tab

---

# Framework Features

- Scalable Cypress framework
- Page Object Model design pattern
- Reusable page methods
- Fixtures support
- Custom Cypress commands
- Accessibility testing
- Negative test coverage
- Clean folder structure
- Reusable locators
- Headless execution support

---

# Project Structure

```text
cypress-demoqa-framework/
│
├── cypress/
│   ├── e2e/
│   │   ├── elements/
│   │   │   ├── textBox.cy.js
│   │   │   └── textBoxAccessibility.cy.js
│   │   │
│   │   └── forms/
│   │       └── practiceForm.cy.js
│   │
│   ├── fixtures/
│   │   └── userData.json
│   │
│   ├── pages/
│   │   ├── BasePage.js
│   │   ├── HomePage.js
│   │   ├── PracticeFormPage.js
│   │   └── TextBoxPage.js
│   │
│   ├── support/
│   │   ├── commands.js
│   │   └── e2e.js
│
├── cypress.config.js
├── package.json
└── README.md
```

---

# Installation

## Clone Repository

```bash
git clone <repository-url>
```

## Navigate to Project

```bash
cd cypress-demoqa-framework
```

## Install Dependencies

```bash
npm install
```

---

# Install Cypress

```bash
npm install cypress --save-dev
```

---

# Install Accessibility Dependencies

```bash
npm install cypress-axe axe-core --save-dev
```

## Install Keyboard Navigation Plugin

```bash
npm install cypress-plugin-tab --save-dev
```

---

# Cypress Configuration

## cypress.config.js

```javascript
const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://demoqa.com',
    viewportWidth: 1366,
    viewportHeight: 768,
    chromeWebSecurity: false,
    video: true,

    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
```

---

# Running Tests

## Open Cypress Test Runner

```bash
npx cypress open
```

## Run All Tests Headless

```bash
npx cypress run
```

## Run Specific Test File

```bash
npx cypress run --spec "cypress/e2e/elements/textBox.cy.js"
```

## Run Accessibility Tests

```bash
npx cypress run --spec "cypress/e2e/elements/textBoxAccessibility.cy.js"
```

---

# Implemented Test Coverage

## Text Box Tests

### Positive Scenarios

- Submit text box form successfully
- Validate submitted user data

### Negative Scenarios

- Invalid email validation
- Empty mandatory fields
- Malformed email formats
- Empty form submission
- Long input handling
- Script injection validation

---

# Accessibility Testing

Accessibility testing implemented using:

- axe-core
- cypress-axe

## Accessibility Coverage

- WCAG validation
- Keyboard navigation
- ARIA validation
- Screen reader support
- Color contrast checks
- Focus management

---

# Page Object Model

## Implemented Pages

- BasePage.js
- HomePage.js
- TextBoxPage.js
- PracticeFormPage.js

## Benefits

- Reusable methods
- Better maintainability
- Cleaner test scripts
- Easier scalability

---

# Fixtures

Test data is stored under:

```text
cypress/fixtures/
```

Example fixture:

```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@test.com",
  "mobile": "9876543210"
}
```

---

# Custom Commands

Custom reusable commands are implemented in:

```text
cypress/support/commands.js
```

Example:

```javascript
Cypress.Commands.add('checkAccessibility', () => {
    cy.checkA11y();
});
```

---

# Best Practices Followed

- Page Object Model architecture
- Reusable locators
- Separate test data using fixtures
- Accessibility-first testing
- Avoid hard waits
- Reusable Cypress commands
- Independent test cases
- Clean and scalable framework structure

---

# Future Enhancements

- Mochawesome Reports
- Allure Reporting
- GitHub Actions CI/CD
- Jenkins Integration
- API Automation
- Cross-browser Testing
- Faker.js Integration
- Data-driven Testing
- Environment Configurations
- Visual Regression Testing

---

# Useful Commands

| Command | Purpose |
|----------|----------|
| npx cypress open | Open Cypress UI |
| npx cypress run | Run all tests |
| npm install | Install dependencies |
| npm install cypress-axe axe-core --save-dev | Install accessibility packages |

---

# References

- Cypress Documentation: https://docs.cypress.io
- DemoQA Website: https://demoqa.com
- axe-core Documentation: https://www.deque.com/axe/core-documentation/
- cypress-axe GitHub: https://github.com/component-driven/cypress-axe

---

# Author
Anusha Jakka 