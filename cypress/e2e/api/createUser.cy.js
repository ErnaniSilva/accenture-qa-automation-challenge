describe('API - Criar Usuário', () => {
  it('Deve criar um usuário com sucesso', () => {
    cy.request({
      method: 'POST',
      url: 'https://demoqa.com/Account/v1/User',
      body: {
        userName: 'ErnaniSilva',
        password: 'Senha123!'
      }
    }).then((res) => {
      expect(res.status).to.eq(201)
      cy.wrap(res.body.userID).as('userId')
    })
  })
})