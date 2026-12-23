# Framework design

- `pages/`: Page Object classes; locators and user actions live here.
- `fixtures/`: reusable Playwright fixtures. `authenticatedPage` performs login before a test requests the fixture.
- `tests/`: test specifications grouped by feature.
- `config/`: environment configuration.
- `utils/`: test data and logging helpers.
- `scripts/`: small cross-platform setup scripts.
- `playwright.config.js`: browser projects, retries, timeouts, artifacts and reporters.

Tests should assert observable outcomes, prefer role/label/placeholder locators, avoid fixed sleeps, and avoid depending on execution order.
