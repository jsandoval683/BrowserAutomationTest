export abstract class BasePage {
    visit(path: string) {
        cy.visit(path)
    }

    get(selector: string) {
        return cy.get(selector)
    }

    getVisible(selector: string) {
        return cy.get(selector, { timeout: 10000 }).should('be.visible')
    }

    clickVisible(selector: string) {
        this.getVisible(selector).click()
    }

    typeVisible(selector: string, text: string) {
        this.getVisible(selector).clear().type(text)
    }

    waitForUrlContains(path: string) {
        cy.url({ timeout: 10000 }).should('include', path)
    }
}