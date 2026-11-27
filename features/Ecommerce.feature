Feature: Ecommerce validation

Scenario Outline: Placing the orders
    Given a login to Ecommerce application with valid "<username>" and "<password>"
    When add product "ZARA COAT 3" to cart
    Then Verify the "ZARA COAT 3" is displayed in cart page
    When Enter the valid details and place the orders
    Then Verify order is present in OrderHistory

Examples:
    | username                | password    |
    | anshika@gmail.com       | Iamking@000 |
    | rahulshetty@gmail.com   | Iamking@000 |
    | amittadas1997@gmail.com | Amit@123    |