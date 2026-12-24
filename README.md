# OrangeHRM Enterprise Playwright JavaScript Framework

A reusable Playwright Test framework for the public OrangeHRM demo application.

**Application URL:** https://opensource-demo.orangehrmlive.com/web/index.php/auth/login

## Included

- JavaScript + Playwright Test
- Page Object Model (LoginPage, DashboardPage)
- Custom fixtures, including an authenticated-page fixture
- Environment configuration through `.env`
- 22 functional tests: 12 login tests and 10 authenticated module/navigation tests
- Tags: `@smoke`, `@regression`
- Chromium, Firefox and WebKit projects
- HTML and JUnit XML reporting
- Screenshot, video and trace capture on failure
- Jenkins declarative pipeline
- Dockerfile
- GitHub Actions workflow

## Prerequisites

- Node.js 20 or later
- npm
- Git
- Jenkins with Pipeline, Git, Credentials Binding and HTML Publisher plugins (for Jenkins reporting)

## Setup

```bash
git clone <your-repository-url>
cd orangehrm-playwright-enterprise
cp .env.example .env
npm install
npx playwright install
```

The public demo commonly uses `Admin` / `admin123`. These are public sample credentials, not private credentials. The demo is shared and can change or become unavailable. Override them in `.env` if necessary.

## Run tests

```bash
# All tests on all configured browser projects
npm test

# Smoke tests
npm run test:smoke

# Login tests
npm run test:login

# Module navigation tests
npm run test:modules

# One browser
npm run test:chromium
npm run test:firefox
npm run test:webkit

# Visible browser
npm run test:headed

# Open the HTML report
npm run report
```

## Environment variables

| Variable | Default | Purpose |
|---|---|---|
| BASE_URL | OrangeHRM host | Application base URL |
| LOGIN_PATH | `/web/index.php/auth/login` | Login route |
| TEST_USERNAME | `Admin` | Demo username |
| TEST_PASSWORD | `admin123` | Demo password |
| BROWSER | unset | Optional single project: chromium, firefox, webkit |
| HEADLESS | `true` | Set `false` for visible browser |
| CI | `false` | Enables CI retries and worker settings |

Never commit `.env` or real credentials. Use Jenkins Credentials or CI secret storage.

## Test case inventory

### Login tests

| ID | Scenario | Tag |
|---|---|---|
| TC_LOGIN_001 | Login page is displayed | smoke, regression |
| TC_LOGIN_002 | Username field is visible and enabled | regression |
| TC_LOGIN_003 | Password field is visible and masked | regression |
| TC_LOGIN_004 | Both fields empty shows required validation | regression |
| TC_LOGIN_005 | Empty username shows required validation | regression |
| TC_LOGIN_006 | Empty password shows required validation | regression |
| TC_LOGIN_007 | Invalid username is rejected | smoke, regression |
| TC_LOGIN_008 | Invalid password is rejected | smoke, regression |
| TC_LOGIN_009 | Invalid username and password are rejected | regression |
| TC_LOGIN_010 | Valid login opens dashboard | smoke, regression |
| TC_LOGIN_011 | Forgot password link is displayed | regression |
| TC_LOGIN_012 | Forgot password opens reset page | regression |

### Authenticated module tests

| ID | Scenario |
|---|---|
| TC_MODULE_001 | Dashboard loads after login |
| TC_MODULE_002 | Admin module opens |
| TC_MODULE_003 | PIM module opens |
| TC_MODULE_004 | Leave module opens |
| TC_MODULE_005 | Time module opens |
| TC_MODULE_006 | Recruitment module opens |
| TC_MODULE_007 | My Info module opens |
| TC_MODULE_008 | Performance module opens |
| TC_MODULE_009 | Directory module opens |
| TC_MODULE_010 | User can log out |

Some navigation assertions are based on the current public demo UI and route conventions. The site is a shared live demo; selectors, permissions, module availability and test data may change. Validate against the live UI if the demo is updated.

## Jenkins setup

1. Push this project to a Git repository.
2. Create a Jenkins Pipeline job.
3. Configure Pipeline script from SCM and point to the repository.
4. Set Script Path to `Jenkinsfile`.
5. Create a Jenkins Username with password credential with ID `orangehrm-demo-credentials`.
6. Ensure Jenkins has Docker Pipeline, Git, Credentials Binding, JUnit and HTML Publisher plugins.
7. Run the job and select the suite and browser parameters.

The Jenkins agent uses the official Playwright container image. If your Jenkins controller/agent policy does not permit Docker agents, replace the Docker agent with a Linux agent that has compatible Node.js, browser binaries and OS dependencies installed.

The Jenkinsfile runs one selected browser per build. Use a matrix or parallel stages if you want all browsers in one build.

## Git workflow

```bash
git init
git add .
git commit -m "Add OrangeHRM Playwright automation framework"
git branch -M main
git remote add origin https://github.com/<org>/<repo>.git
git push -u origin main
```

Recommended branch model: `main`, `develop`, and `feature/<name>`.

## Reports and debugging

- HTML report: `playwright-report/index.html`
- JUnit XML: `test-results/junit-results.xml`
- Failure screenshots, videos and traces: attached to Playwright test results when available

```bash
npx playwright show-report
```

## Notes

- Tests are designed to be independent and mostly read-only.
- Login tests intentionally submit invalid credentials to validate error handling.
- Do not run load tests or high-volume parallel tests against the public demo.
- Tune `workers` and CI concurrency conservatively because the demo is shared infrastructure.
- `npm install` creates `package-lock.json`; commit that lockfile for reproducible CI installs. After committing it, use `npm ci` in Jenkins and local clean builds.
