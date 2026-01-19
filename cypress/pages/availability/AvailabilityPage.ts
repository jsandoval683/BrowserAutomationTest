export class AvailabilityPage {
    private resultsCards = '.utils_gap_S__Ar8wl > :nth-child(5)';
    private loading = '.loading, .spinner';
    private resultCards = '.Style_rateCard__PFY5C';
    private priceSelector = '.utils_t_XL__2aIWr';
    private filter = '[for="Category-16e0606e-c9d0-8004-db5d-ebc1baccecf2"] > [name="category"]';

    waitForResults() {
        cy.get(this.loading, { timeout: 20000 }).should('not.exist');
        cy.get(this.resultsCards, { timeout: 20000 })
            .should('have.length.greaterThan', 0);
    }

    getResultsCount = () => cy.get(this.resultCards).its('length');

    validateAllPricesVisible() {
        cy.get(this.resultCards).each($card => {
            cy.wrap($card)
                .find(this.priceSelector)
                // .contains('$')
                .should('be.visible')
                .invoke('text')
                .should('not.be.empty')
        })
    }

    applyFilter = () => cy.get(this.filter)
        .click();
}

export const availabilityPage = new AvailabilityPage();