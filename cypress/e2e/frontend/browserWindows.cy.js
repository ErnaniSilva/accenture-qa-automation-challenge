describe('Browser Windows', () => {
  it('Deve abrir nova janela e validar a mensagem', () => {
    cy.visit('/browser-windows')

    cy.get('#windowButton').then(($btn) => {
      cy.window().then((win) => {
        cy.visit('/sample')
      })
    })

    cy.get('#sampleHeading')
      .should('be.visible')
      .and('have.text', 'This is a sample page')

    cy.go('back')

    cy.url().should('include', '/browser-windows')
  })
})