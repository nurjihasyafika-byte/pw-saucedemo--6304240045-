export class InventoryPage {
  constructor(page) {
    this.page          = page;
    this.title         = page.getByTestId('title');
    this.cartBadge     = page.getByTestId('shopping-cart-badge');
    this.cartLink      = page.getByTestId('shopping-cart-link');
    this.sortDropdown  = page.getByTestId('product-sort-container');
    this.inventoryItem = page.getByTestId('inventory-item');
    this.itemPrices    = page.getByTestId('inventory-item-price');
    this.itemNames     = page.getByTestId('inventory-item-name');
  }

  async addToCart(productName) {
    const slug = productName.replace(/\s+/g, '-').toLowerCase();
    await this.page.getByTestId(`add-to-cart-${slug}`).click();
  }

  async openCart() {
    await this.cartLink.click();
  }

  async sortBy(option) {
    await this.sortDropdown.selectOption(option);
  }
}
