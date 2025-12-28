import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import LoginPage from "../../e2e/pages/LoginPage";

const loginPage = new LoginPage();

/**
 * HOMEPAGE
 */
Given("User is on homepage", () => {
  cy.visit("/");
  cy.contains("Masuk").should("be.visible");
});

/**
 * PROMO BANNER
 */
Given("Promo banner is closed if exists", () => {
  cy.get("body").then(($body) => {
    const closeBtn = $body.find('svg[viewBox="0 0 45 46"]');
    if (closeBtn.length) {
      cy.wrap(closeBtn).click({ force: true });
    }
  });
});

/**
 * CLICK MASUK
 */
When("User clicks Masuk button", () => {
  cy.contains("Masuk").click();
  cy.get("#page-login__button-login").should("be.visible");
});

/**
 * SWITCH TO EMAIL TAB
 */
When("User switches login method to email", () => {
  loginPage.switchToEmailTab();
});

/**
 * INPUT PHONE
 */
When("User inputs phone number {string}", (phone) => {
  loginPage.fillPhone(phone);
});

/**
 * INPUT EMAIL
 */
When("User inputs email {string}", (email) => {
  loginPage.fillEmail(email);
});

/**
 * INPUT PASSWORD
 */
When("User inputs password {string}", (password) => {
  loginPage.fillPassword(password);
});

/**
 * SUBMIT FORM
 */
When("User submits login form", () => {
  loginPage.submit();
});

/**
 * INVALID LOGIN
 */
Then("Error message should be displayed", () => {
  cy.contains(/password|akun|tidak sesuai|salah/i).should("be.visible");
});

/**
 * VALID LOGIN
 */
Then("User should be logged in successfully", () => {
  cy.url().should("not.include", "/login");
});
