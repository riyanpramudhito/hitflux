# API Testing Framework

This project contains an API testing framework built with Playwright.

## How to Run Tests

### 1. Install Dependencies

Make sure you have Node.js installed. Then, install the project dependencies:

```bash
npm install
```

### 2. Environment Variables

This project uses environment variables defined in the `.env` file. Ensure this file is configured correctly with your base URLs and API endpoints.

Example `.env` file:
```
BASE_URL_STAGING=https://staging.api.com
BASE_URL_PREPROD=https://preprod.api.com
BASE_URL_PROD=https://api.com

ENDPOINT_LOGIN=/auth/login
ENDPOINT_REGISTER=/auth/register
ENDPOINT_USER_PROFILE=/user/profile
```

### 3. Running Tests

Tests can be run for different environments (projects) as configured in `playwright.config.ts`.

#### Run all tests in all configured environments:

```bash
npx playwright test
```

#### Run tests for a specific environment (project):

Use the `--project` flag followed by the project name (e.g., `staging`, `preprod`, `prod`).

```bash
npx playwright test --project=staging
npx playwright test --project=preprod
npx playwright test --project=prod
```

#### Run a specific test file:

You can specify the path to the test file.

```bash
npx playwright test test/login.ts
npx playwright test test/get_dashboard.ts
```

#### Run tests in UI mode (with Playwright UI):

```bash
npx playwright test --ui
```
