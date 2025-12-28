import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import PromoPage from "../../e2e/pages/PromoPage";
import CartModal from "../../e2e/pages/CartModal";
import LoginPage from "../../e2e/pages/LoginPage";

const promoPage = new PromoPage();
const cartModal = new CartModal();
const loginPage = new LoginPage();

Given("User already logged in", () => {
  cy.visit("/");

  // close promo if exists
  cy.get("body").then(($body) => {
    const closeBtn = $body.find('svg[viewBox="0 0 45 46"]');
    if (closeBtn.length) {
      cy.wrap(closeBtn).click({ force: true });
    }
  });

  cy.contains("Masuk").click();

  loginPage.fillPhone("82136409633");
  loginPage.fillPassword("Test123!");
  loginPage.submit();

  cy.url().should("not.include", "/login");
});

When("User adds promo product to cart", () => {
  promoPage.addPromoProduct();
});

When("User opens cart modal", () => {
  promoPage.openCart();
});

When("User clicks Beli Sekarang", () => {
  cartModal.clickCheckout();
});

Then("User should be redirected to checkout page", () => {
  cy.url().should("include", "checkout");
});
