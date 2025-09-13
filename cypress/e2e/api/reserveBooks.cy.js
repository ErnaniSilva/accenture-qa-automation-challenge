describe('API - Reservar Livros', () => {
  it('Deve reservar dois livros', function() {
    cy.get('@books').then(books => {
      const firstTwoBooks = books.slice(0, 2).map(b => ({ isbn: b.isbn }))
      cy.get('@userId').then(userId => {
        cy.request({
          method: 'POST',
          url: 'https://demoqa.com/BookStore/v1/Books',
          body: { userId: userId, collectionOfIsbns: firstTwoBooks },
          headers: { 'Content-Type': 'application/json' }
        }).then(res => {
          expect(res.status).to.eq(201)
        })
      })
    })
  })
})