import { BasePage } from '../base/BasePage';
import { DatePicker } from '../../components/DatePicker';
import { TimePicker } from '../../components/TimePicker';

class SearchFormPage extends BasePage {
    private pickupInput = '#qs_pickup_location';
    private returnInput = '#qs_return_locations';
    private returnSwitch = '.Style_desktopOnly__mAcpI > .utils_align_items_center__Rf14U > .Style_label__0g8U1 > .Style_body__Ilv1F';
    private pickupDateInput = '[name="checkin"]';
    private pickupTimeInput = '#qs_checkin_hour';

    private dropoffDateInput = '#checkout';
    private dropoffTimeInput = '#qs_checkout_hour';
    private searchButton = '#qs_search';

    private datePicker = new DatePicker();
    private timePicker = new TimePicker();

    open = () => this.visit('/');

    selectPickupLocation(location: string) {
        cy.get(this.pickupInput)
            .should('be.visible')
            .click();

        cy.get(this.pickupInput).type(location, { delay: 100 }).then(() => {
            this.selectFromDropdown(location);
        });
    }

    clickOnReturnLocationSwitch = () => cy.get(this.returnSwitch).should('be.visible').click();

    selectDropoffLocation(location: string) {
        cy.get(this.returnInput)
            .should('be.visible')
            .click();

        cy.get(this.returnInput).type(location, { delay: 100 }).then(() => {
            this.selectFromDropdown(location);
        });
    }

    private selectFromDropdown(optionText: string) {

        cy.get('.ant-select-dropdown:visible', { timeout: 10000 })
            .should('exist')
            .within(() => {
                cy.get('[role="listbox"]').should('exist')
                    .get('[role="option"] .ant-select-item-option-content').should('exist')
                    .contains(optionText)
                    .should('be.visible')
                    .click();
            });
    }

    selectPickupAndReturnDate() {
        this.datePicker.open(this.pickupDateInput);
        this.datePicker.selectDate(180, 182);
    }

    selectPickupAndReturnTime() {
        this.timePicker.open(this.pickupTimeInput);
        this.timePicker.selectTime('03:00 PM');

        this.timePicker.open(this.dropoffTimeInput);
        this.timePicker.selectTime('10:00 AM');
    }

    clickOnSearchButton = () => cy.get(this.searchButton)
        .should('be.visible')
        .click();
}

export const searchFormPage = new SearchFormPage();