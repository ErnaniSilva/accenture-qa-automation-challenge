describe('API - Detalhes do Usuário', () => {
  it('Deve listar detalhes do usuário com livros reservados', function() {
    cy.get('@userId').then(userId => {
      cy.request(`https://demoqa.com/Account/v1/User/${userId}`).then(res => {
        expect(res.status).to.eq(200)
        cy.log(JSON.stringify(res.body))
      })
    })
  })
})