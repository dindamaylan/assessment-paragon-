class BasePage {
  closeModalIfExist() {
    cy.get("body").then(($body) => {
      if ($body.find(".chakra-modal__content-container").length > 0) {
        cy.get(".chakra-modal__content-container svg")
          .first()
          .click({ force: true });
      }
    });
  }
}

export default BasePage;
