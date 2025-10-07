# Example API Test Automation with Playwright

This is a small example project showing how to automate **API testing** using [Playwright](https://playwright.dev/).  
The goal of this project is to demonstrate a structured approach to testing REST API endpoints, including CRUD operations and negative test cases.

---

## Project Overview

This project uses:

- **Playwright Test Runner** – for API testing and assertions
- **MockAPI.io** – as a mock backend (simulating a REST API)

It covers:

- `GET` – retrieving users
- `POST` – creating users
- `PATCH` – updating users
- `DELETE` – removing users
- CRUD - Full user lifecycle
- Example **negative tests** (validation errors)

---

## How to run

Before running, make sure you have **Node.js** installed
Install dependencies:
From the project root:

```bash
npm install
```

Run Tests:
`npx playwright test`

Run specific test:
`npx playwright test src/tests/get.spec.ts`

### Notes

The project uses MockAPI.io, which doesn’t enforce input validation in the free version.
For that reason, negative validation tests are marked as skip with annotations.

Each test uses Playwright’s built-in request fixture for direct HTTP requests, no browser UI is used.
