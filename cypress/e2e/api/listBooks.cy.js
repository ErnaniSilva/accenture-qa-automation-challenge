describe('API - Listar Livros', () => {
  it('Deve listar todos os livros disponíveis', () => {
    cy.request('GET', 'https://demoqa.com/BookStore/v1/Books').then(res => {
      expect(res.status).to.eq(200)
      cy.wrap(res.body.books).as('books')
    })
  })
})