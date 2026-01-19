Feature: Location autocomplete

  Scenario: Select pickup and dropoff locations
    Given the user is on the home page
    When the user selects pickup and dropoff locations
    When the user selects pickup and dropoff date and time
    And the user click on search button
    Then available cars are displayed
    Then all car prices are visible
    Then the user applies a filter
    Then the number of results should be different
