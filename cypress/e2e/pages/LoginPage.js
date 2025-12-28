class LoginPage {
  elements = {
    phoneInput: () => cy.get('#page-login__tabs-number__input-number'),
    emailInput: () => cy.get('#page-login__tabs-email__input-email'),
    passwordInput: () => cy.get('#page-login__tabs-email__input-password'),
    emailTab: () => cy.get('#page-login__tabs-email'),
    loginButton: () => cy.get('#page-login__button-login'),
  };

  switchToEmailTab() {
    this.elements.emailTab().click();
    this.elements.emailInput().should("be.visible");
  }

  fillPhone(phone) {
    this.elements.phoneInput().clear().type(phone);
  }

  fillEmail(email) {
    this.elements.emailInput().clear().type(email);
  }

  fillPassword(password) {
    this.elements.passwordInput().clear().type(password);
  }

  submit() {
    this.elements.loginButton().click();
  }
}

export default LoginPage;
