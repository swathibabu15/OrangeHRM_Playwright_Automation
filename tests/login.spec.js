const { test, expect } = require('../fixtures/testFixture');
const { users } = require('../utils/testData');

test.describe('OrangeHRM -  Login functionality', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('@smoke @regression TC_LOGIN_001 - Login page is displayed', async ({ loginPage, page }) => {
    await loginPage.expectLoginPage();
    await expect(page).toHaveTitle(/OrangeHRM/);
  });

  test('@smoke @regression TC_LOGIN_002 - Username field is visible and enabled', async ({ loginPage }) => {
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.usernameInput).toBeEnabled();
  });

  test('@regression TC_LOGIN_003 - Password field is visible and masked', async ({ loginPage }) => {
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
  });

  test('@regression TC_LOGIN_004 - Login with both fields empty shows required validation', async ({ loginPage }) => {
    await loginPage.submit();
    await expect(loginPage.requiredMessages).toHaveCount(2);
  });

  test('@regression TC_LOGIN_005 - Empty username shows required validation', async ({ loginPage }) => {
    await loginPage.enterPassword(users.valid.password);
    await loginPage.submit();
    await expect(loginPage.requiredMessages).toHaveCount(1);
    await expect(loginPage.usernameInput).toBeVisible();
  });

  test('@regression TC_LOGIN_006 - Empty password shows required validation', async ({ loginPage }) => {
    await loginPage.enterUsername(users.valid.username);
    await loginPage.submit();
    await expect(loginPage.requiredMessages).toHaveCount(1);
    await expect(loginPage.passwordInput).toBeVisible();
  });

  test('@smoke @regression TC_LOGIN_007 - Invalid username is rejected', async ({ loginPage }) => {
    await loginPage.login(users.invalidUsername.username, users.invalidUsername.password);
    await expect(loginPage.invalidCredentialsMessage).toBeVisible();
    await loginPage.expectLoginPage();
  });

  test('@smoke @regression TC_LOGIN_008 - Invalid password is rejected', async ({ loginPage }) => {
    await loginPage.login(users.invalidPassword.username, users.invalidPassword.password);
    await expect(loginPage.invalidCredentialsMessage).toBeVisible();
  });

  test('@regression TC_LOGIN_009 - Invalid username and password are rejected', async ({ loginPage }) => {
    await loginPage.login(users.invalidBoth.username, users.invalidBoth.password);
    await expect(loginPage.invalidCredentialsMessage).toBeVisible();
  });

  test('@smoke @regression TC_LOGIN_010 - Valid user can log in successfully', async ({ loginPage, page }) => {
    await loginPage.login(users.valid.username, users.valid.password);
    await loginPage.expectDashboardUrl();
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  });

  test('@regression TC_LOGIN_011 - Forgot password link is displayed', async ({ loginPage }) => {
    await expect(loginPage.forgotPasswordLink).toBeVisible();
  });

  test('@regression TC_LOGIN_012 - Forgot password opens reset-password page', async ({ loginPage, page }) => {
    await loginPage.forgotPasswordLink.click();
    await expect(page).toHaveURL(/requestPasswordResetCode/);
    await expect(page.getByRole('heading', { name: /Reset Password/i })).toBeVisible();
  });
    test('@smoke @regression TC_LOGIN_013 - Invalid username is rejected', async ({ loginPage }) => {
    await loginPage.login(users.invalidUsername.username, users.invalidUsername.password);
    await expect(loginPage.invalidCredentialsMessage).toBeVisible();
    await loginPage.expectLoginPage();
  });

});
