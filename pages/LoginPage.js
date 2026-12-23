const { expect } = require('@playwright/test');
const { environment } = require('../config/environment');

class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.loginHeading = page.getByRole('heading', { name: 'Login' });
    this.invalidCredentialsMessage = page.getByText('Invalid credentials');
    this.requiredMessages = page.locator('.oxd-input-field-error-message');
    this.forgotPasswordLink = page.getByText('Forgot your password?');
  }

  async open() {
    await this.page.goto(environment.loginPath);
    await expect(this.loginHeading).toBeVisible();
  }

  async enterUsername(username) {
    await this.usernameInput.fill(username);
  }

  async enterPassword(password) {
    await this.passwordInput.fill(password);
  }

  async submit() {
    await this.loginButton.click();
  }

  async login(username = environment.username, password = environment.password) {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.submit();
  }

  async expectLoginPage() {
    await expect(this.loginHeading).toBeVisible();
    await expect(this.usernameInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
  }

  async expectDashboardUrl() {
    await expect(this.page).toHaveURL(/\/dashboard\/index/);
  }
}

module.exports = { LoginPage };
