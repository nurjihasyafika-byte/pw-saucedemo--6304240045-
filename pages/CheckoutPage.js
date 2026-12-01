export class CheckoutPage {
  constructor(page) {
    this.page           = page;
    this.firstNameInput = page.getByTestId('firstName');
    this.lastNameInput  = page.getByTestId('lastName');
    this.postalInput    = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.finishButton   = page.getByTestId('finish');
    this.completeHeader = page.getByTestId('complete-header');
    this.errorMessage   = page.getByTestId('error');
  }

  async fillInfo(firstName, lastName, postalCode) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalInput.fill(postalCode);
    await this.continueButton.click();
  }

  async finish() {
    await this.finishButton.click();
  }
}
