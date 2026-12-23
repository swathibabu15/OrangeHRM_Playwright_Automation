const { test, expect } = require('../fixtures/testFixture');

test.describe('OrangeHRM - Authenticated module navigation', () => {
  test('TC_MODULE_001 - Dashboard loads after login', async ({ authenticatedPage }) => {
    await expect(authenticatedPage.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  });

  test('TC_MODULE_002 - Admin module opens', async ({ authenticatedPage, dashboardPage }) => {
    await dashboardPage.openModule('Admin');
    await expect(authenticatedPage).toHaveURL(/\/admin\/viewAdminModule/);
    await expect(authenticatedPage.getByRole('heading', { name: 'System Users' })).toBeVisible();
  });

  test('TC_MODULE_003 - PIM module opens', async ({ authenticatedPage, dashboardPage }) => {
    await dashboardPage.openModule('PIM');
    await expect(authenticatedPage).toHaveURL(/\/pim\/viewPimModule/);
    await expect(authenticatedPage.getByRole('heading', { name: 'Employee Information' })).toBeVisible();
  });

  test('TC_MODULE_004 - Leave module opens', async ({ authenticatedPage, dashboardPage }) => {
    await dashboardPage.openModule('Leave');
    await expect(authenticatedPage).toHaveURL(/\/leave\/viewLeaveModule/);
    await expect(authenticatedPage.getByRole('heading', { name: 'Leave' })).toBeVisible();
  });

  test('TC_MODULE_005 - Time module opens', async ({ authenticatedPage, dashboardPage }) => {
    await dashboardPage.openModule('Time');
    await expect(authenticatedPage).toHaveURL(/\/time\//);
    await expect(authenticatedPage.locator('header')).toBeVisible();
  });

  test('TC_MODULE_006 - Recruitment module opens', async ({ authenticatedPage, dashboardPage }) => {
    await dashboardPage.openModule('Recruitment');
    await expect(authenticatedPage).toHaveURL(/\/recruitment\/viewRecruitmentModule/);
    await expect(authenticatedPage.locator('header')).toBeVisible();
  });

  test('TC_MODULE_007 - My Info module opens', async ({ authenticatedPage, dashboardPage }) => {
    await dashboardPage.openModule('My Info');
    await expect(authenticatedPage).toHaveURL(/\/pim\/viewPersonalDetails/);
    await expect(authenticatedPage.locator('header')).toBeVisible();
  });

  test('TC_MODULE_008 - Performance module opens', async ({ authenticatedPage, dashboardPage }) => {
    await dashboardPage.openModule('Performance');
    await expect(authenticatedPage).toHaveURL(/\/performance\/searchEvaluatePerformanceReview/);
    await expect(authenticatedPage.locator('header')).toBeVisible();
  });

  test('TC_MODULE_009 - Directory module opens', async ({ authenticatedPage, dashboardPage }) => {
    await dashboardPage.openModule('Directory');
    await expect(authenticatedPage).toHaveURL(/\/directory\/viewDirectory/);
    await expect(authenticatedPage.locator('header')).toBeVisible();
  });

  test('TC_MODULE_010 - User can log out', async ({ authenticatedPage, dashboardPage, page }) => {
    await dashboardPage.logout();
    await expect(page).toHaveURL(/\/auth\/login/);
    await expect(page.getByPlaceholder('Username')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();
  });
});
