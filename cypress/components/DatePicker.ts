import { getFutureTimestamp } from '../utils/date.utils';

export class DatePicker {
    private panel = '[class="calendar"]';
    private dayCell = '.ant-picker-cell-inner';
    private calendar = '[class="days-grid"]';
    private nextMonthBtn = '[class="next-button unit"]';

    open(inputSelector: string) {
        cy.get(inputSelector).should('be.visible').click();
        cy.get(this.panel, { timeout: 10000 }).should('be.visible');
    }

    selectDate(pickupDate: number, returnDate: number) {
        let timestamp = getFutureTimestamp(pickupDate);
        let pickupDateSelected = false;

        const findAndSelect = () => {
            cy.get(this.calendar).then($cal => {
                const day = $cal.find(`.day.unit[data-time="${timestamp}"]`)

                if (day.length) {
                    cy.wrap(day)
                        .should('not.have.class', 'not-available')
                        .click();
                    if (!pickupDateSelected) {
                        timestamp = getFutureTimestamp(returnDate);
                        findAndSelect();
                        pickupDateSelected = true;
                    }
                } else {
                    cy.get(this.nextMonthBtn).click({ multiple: true, force: true });
                    cy.wait(200);
                    findAndSelect();
                }
            });
        }

        findAndSelect();
    }
}