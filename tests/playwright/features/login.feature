@ui
Feature: SauceDemo login and cart
  As a shopper
  I want to log in and add products to my cart
  So that I can buy them

  Background:
    Given I am on the login page

  @smoke
  Scenario: Valid user logs in and adds an item to the cart
    When I log in as "standard_user" with password "secret_sauce"
    Then I should be on the products page
    And the page title should be "Products"
    When I add "sauce-labs-backpack" to the cart
    Then the cart badge should show 1

  Scenario: Locked-out user sees an error
    When I log in as "locked_out_user" with password "secret_sauce"
    Then I should see the error "locked out"

  Scenario Outline: Login result for different users
    When I log in as "<username>" with password "<password>"
    Then I should see the "<result>" result

    Examples:
      | username                | password     | result   |
      | standard_user           | secret_sauce | products |
      | performance_glitch_user | secret_sauce | products |
      | standard_user           | wrong_pass   | error    |
