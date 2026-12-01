export class CartPage {
  constructor(page) {
    this.page           = page;
    this.cartItems      = page.getByTestId('inventory-item');
    this.checkoutButton = page.getByTestId('checkout');
    this.continueButton = page.getByTestId('continue-shopping');
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}
