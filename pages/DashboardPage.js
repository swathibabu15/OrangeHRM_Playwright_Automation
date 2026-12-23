const { expect } = require('@playwright/test');

class DashboardPage {
  constructor(page) {
    this.page = page;
    this.dashboardHeading = page.getByRole('heading', { name: 'Dashboard' });
    this.userDropdown = page.locator('.oxd-userdropdown-tab');
    this.logoutLink = page.getByRole('menuitem', { name: 'Logout' });
    this.sideMenu = page.locator('aside.oxd-sidepanel');
  }

  async expectLoaded() {
    await expect(this.dashboardHeading).toBeVisible();
    await expect(this.sideMenu).toBeVisible();
  }

  async openModule(moduleName) {
    const link = this.page.locator('a.oxd-main-menu-item')
      .filter({ hasText: moduleName });
    await expect(link).toBeVisible();
    await link.click();
  }

  async logout() {
    await this.userDropdown.click();
    await this.logoutLink.click();
  }
}

module.exports = { DashboardPage };
