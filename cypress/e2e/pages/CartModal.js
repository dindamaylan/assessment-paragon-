class CartModal {
  elements = {
    checkoutButton: () =>
      cy.contains(/beli sekarang|checkout/i),
  };

  clickCheckout() {
    this.elements.checkoutButton()
      .should("be.visible")
      .click();
  }
}

export default CartModal;
