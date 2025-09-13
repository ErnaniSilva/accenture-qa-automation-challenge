describe('API - Autorizar Usuário', () => {
  it('Deve verificar se o usuário está autorizado', function() {
    cy.get('@token').then(token => {
      cy.request({
        method: 'GET',
        url: 'https://demoqa.com/Account/v1/Authorized',
        headers: { Authorization: `Bearer ${token}` }
      }).then(res => {
        expect(res.status).to.eq(200)
        expect(res.body).to.eq(true)
      })
    })
  })
})