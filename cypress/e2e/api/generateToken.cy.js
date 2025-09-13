describe('API - Gerar Token', () => {
  it('Deve gerar token válido', function() {
    cy.get('@userId').then(userId => {
      cy.request({
        method: 'POST',
        url: 'https://demoqa.com/Account/v1/GenerateToken',
        body: {
          userName: 'ErnaniSilva',
          password: 'Senha123!'
        }
      }).then((res) => {
        expect(res.status).to.eq(200)
        cy.wrap(res.body.token).as('token')
      })
    })
  })
})