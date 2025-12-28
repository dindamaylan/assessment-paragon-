Feature: Add to Cart

  Background:
    Given User already logged in
    And Promo banner is closed if exists

  Scenario: User add product to cart and go to checkout
    When User adds promo product to cart
    And User opens cart modal
    And User clicks Beli Sekarang
    Then User should be redirected to checkout page
