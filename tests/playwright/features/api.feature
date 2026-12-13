@api
Feature: JSONPlaceholder Posts API
  As an API consumer
  I want to create, read, update and delete posts
  So that I can manage blog content

  Scenario: Get a single post
    When I send a GET request to "/posts/1"
    Then the response status should be 200
    And the response header "content-type" should contain "application/json"
    And the response body should contain:
      | field  | value |
      | id     | 1     |
      | userId | 1     |

  Scenario: Get posts filtered by user
    When I send a GET request to "/posts" with query params:
      | userId | 1 |
    Then the response status should be 200
    And every item in the response should have "userId" equal to 1

  Scenario: Create a post
    When I send a POST request to "/posts" with body:
      """
      { "title": "QA automation", "body": "Created by Playwright BDD", "userId": 7 }
      """
    Then the response status should be 201
    And the response body should match the request body
    And the response body should have field "id"

  Scenario: Update and delete a post
    When I send a PUT request to "/posts/1" with body:
      """
      { "id": 1, "title": "updated", "body": "updated body", "userId": 1 }
      """
    Then the response status should be 200
    And the response field "title" should be "updated"
    When I send a DELETE request to "/posts/1"
    Then the response status should be 200

  Scenario Outline: Status codes for different resources
    When I send a GET request to "<path>"
    Then the response status should be <status>

    Examples:
      | path          | status |
      | /posts/1      | 200    |
      | /users/1      | 200    |
      | /posts/999999 | 404    |
