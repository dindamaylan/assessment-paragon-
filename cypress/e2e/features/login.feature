Feature: Login

  Background:
    Given User is on homepage
    And Promo banner is closed if exists

  Scenario Outline: User login with invalid phone credential
    When User clicks Masuk button
    And User inputs phone number "<phone>"
    And User inputs password "<password>"
    And User submits login form
    Then Error message should be displayed

    Examples:
      | phone        | password    |
      | 82136409633  | wrongpass   |
      | 81234567890  | Test123!    |

  Scenario: User login with valid phone credential
    When User clicks Masuk button
    And User inputs phone number "82136409633"
    And User inputs password "Test123!"
    And User submits login form
    Then User should be logged in successfully

  Scenario Outline: User login with invalid email credential
    When User clicks Masuk button
    And User switches login method to email
    And User inputs email "<email>"
    And User inputs password "<password>"
    And User submits login form
    Then Error message should be displayed

    Examples:
      | email              | password   |
      | dinda@yopmail.com  | wrongpass  |

  Scenario: User login with valid email credential
    When User clicks Masuk button
    And User switches login method to email
    And User inputs email "dinda@yopmail.com"
    And User inputs password "Test123!"
    And User submits login form
    Then User should be logged in successfully
