// C:\playwright-sample\pages\DashboardPage.js
class DashboardPage {
  constructor(page) {
    this.page = page;
    this.flashMessage = '#flash'; // ログイン後のメッセージ
  }
  async getFlashMessage() {
    await this.page.waitForSelector(this.flashMessage);
    return this.page.textContent(this.flashMessage);
  }
}
module.exports = { DashboardPage };