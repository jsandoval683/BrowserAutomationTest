export class TimePicker {
    private panel = '#qs_checkin_hour_list';
    private timeCell = '[role="option"]';

    open(inputSelector: string) {
        cy.get(inputSelector)
            .click({ multiple: true, force: true });
        cy.get(this.panel, { timeout: 10000 }).should('be.visible');
    }

    selectTime(time: string) {
        cy.get(this.panel).within(() => {
            cy.contains(this.timeCell, time)
                .click({ force: true });
        });
    }
}