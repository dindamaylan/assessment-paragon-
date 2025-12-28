class PromoPage {
  elements = {
    promoProduct: () =>
      cy.get('.styles_product__product-container__vLAe3'),

    addToCartButton: (index = 0) =>
      cy
        .get('button#add-to-cart-recomendation')
        .eq(index),

    cartIcon: () =>
      cy.get('a[href*="cart"], button[aria-label*="cart"]'),
  };

  addPromoProduct() {
    this.elements.addToCartButton(0)
      .should('be.visible')
      .click();
  }

  openCart() {
    this.elements.cartIcon()
      .should('be.visible')
      .click();
  }
}

export default PromoPage;
