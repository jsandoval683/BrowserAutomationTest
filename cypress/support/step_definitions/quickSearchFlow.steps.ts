import { Then, When } from "@badeball/cypress-cucumber-preprocessor";
import { availabilityPage } from "@pages/availability/AvailabilityPage";
import { searchFormPage } from "@pages/search/SearchFormPage";

When('the user selects pickup and dropoff locations', () => {
  searchFormPage.selectPickupLocation('Aeropuerto Internacional de Orlando');
  searchFormPage.clickOnReturnLocationSwitch();
  searchFormPage.selectDropoffLocation('Aeropuerto Internacional de Fort Lauderdale');
});

When('the user selects pickup and dropoff date and time', () => {
  searchFormPage.selectPickupAndReturnDate();
  searchFormPage.selectPickupAndReturnTime();
});

When('the user click on search button', () => {
  searchFormPage.clickOnSearchButton();
});

Then('available cars are displayed', () => {
  availabilityPage.waitForResults();
});

Then('all car prices are visible', () => {
  availabilityPage.validateAllPricesVisible();
});

let initialCount: number

When('the user applies a filter', () => {

  availabilityPage.getResultsCount().then(count => {
    initialCount = count;
  });

  availabilityPage.applyFilter();
});

Then('the number of results should be different', () => {

  availabilityPage.getResultsCount().then(newCount => {
    expect(newCount).to.not.equal(initialCount);
  });
});