import { expect, Page } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly title;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('[data-test="title"]');
  }

  async verifyIsOnProductsPage() {
    await expect(this.title).toHaveText('Products');
  }
}
