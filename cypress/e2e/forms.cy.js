describe('form tests', () => {
    beforeEach(() => {
      cy.visit('/forms')
    })

    it('test subscribe form', () => {
        cy.contains(/testing forms/i)
        cy.getDataTest('subscribe-form').find('input').as('subscribe-input')
        cy.get('@subscribe-input').type('yassersaad795@gmail.com')
        cy.contains(/Successfully subbed: yassersaad795@gmail.com!/i).should('not.exist')
        cy.getDataTest('subscribe-button').click()
        cy.contains(/Successfully subbed: yassersaad795@gmail.com!/i).should('exist')
        cy.wait(3000)
        cy.contains(/Successfully subbed: yassersaad795@gmail.com!/i).should('not.exist')
        cy.get('@subscribe-input').type('yassersaad795@gmail.io')
        cy.contains(/Invalid email: yassersaad795@gmail.io!/i).should('not.exist')
        cy.getDataTest('subscribe-button').click()
        cy.contains(/Invalid email: yassersaad795@gmail.io!/i).should('exist')
        cy.wait(3000)
        cy.contains(/Invalid email: yassersaad795@gmail.io!/i).should('not.exist')
        cy.getDataTest('subscribe-button').click()
        cy.contains(/fail/i).should('exist')


    })    
    
})